/**
 * API Routes
 * ===========
 * POST /api/upload          — Upload CSV dataset
 * POST /api/predict         — Run LSTM prediction
 * GET  /api/download-results — Download predictions CSV
 */

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const csv = require('csv-parser');

// ============================================================
// Multer Configuration — File Upload
// ============================================================

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '..', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Use a timestamp prefix to avoid filename collisions
    const uniqueName = `dataset_${Date.now()}.csv`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    // Only accept CSV files
    if (file.mimetype === 'text/csv' || 
        file.originalname.endsWith('.csv') ||
        file.mimetype === 'application/vnd.ms-excel') {
      cb(null, true);
    } else {
      cb(new Error('Only CSV files are allowed!'), false);
    }
  },
  limits: {
    fileSize: 50 * 1024 * 1024  // 50MB max
  }
});

// Required columns for the prediction model
const REQUIRED_COLUMNS = [
  'holiday', 'temp', 'rain_1h', 'snow_1h', 'clouds_all',
  'weather_main', 'hour', 'day_of_week', 'month', 'weekend'
];

// ============================================================
// POST /api/upload — Upload & Validate CSV
// ============================================================

router.post('/upload', upload.single('dataset'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        error: 'No file uploaded. Please select a CSV file.' 
      });
    }

    const filePath = req.file.path;
    const fileName = req.file.originalname;

    // Read and validate CSV
    const rows = [];
    const columns = [];

    await new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('headers', (headers) => {
          columns.push(...headers);
        })
        .on('data', (row) => {
          rows.push(row);
        })
        .on('end', resolve)
        .on('error', reject);
    });

    // Validate required columns
    const missingColumns = REQUIRED_COLUMNS.filter(col => !columns.includes(col));
    const hasAllColumns = missingColumns.length === 0;

    // Get preview (first 5 rows)
    const preview = rows.slice(0, 5);

    // Check for traffic_volume column (for actual vs predicted comparison)
    const hasTrafficVolume = columns.includes('traffic_volume');

    res.json({
      success: true,
      fileName,
      filePath: req.file.filename,
      totalRows: rows.length,
      columns,
      hasAllColumns,
      missingColumns,
      hasTrafficVolume,
      preview
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || 'Failed to process uploaded file.'
    });
  }
});

// ============================================================
// POST /api/predict — Run LSTM Prediction
// ============================================================

router.post('/predict', async (req, res) => {
  try {
    const { filePath } = req.body;

    if (!filePath) {
      return res.status(400).json({ 
        success: false, 
        error: 'No file specified. Please upload a dataset first.' 
      });
    }

    const csvPath = path.join(__dirname, '..', 'uploads', filePath);
    
    if (!fs.existsSync(csvPath)) {
      return res.status(404).json({ 
        success: false, 
        error: 'Dataset file not found. Please upload again.' 
      });
    }

    // Path to Python prediction script
    const pythonScript = path.join(__dirname, '..', '..', 'python', 'predict.py');
    
    // Path to scaler (if it exists)
    const scalerPath = path.join(__dirname, '..', '..', 'scaler.save');

    // Build command arguments
    const args = [pythonScript, csvPath];
    if (fs.existsSync(scalerPath)) {
      args.push(scalerPath);
    }

    // Spawn Python process
    const python = spawn('python', args, {
      cwd: path.join(__dirname, '..', '..'),
      timeout: 120000  // 2 minute timeout
    });

    let stdout = '';
    let stderr = '';

    python.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    python.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    python.on('close', (code) => {
      if (code !== 0) {
        console.error('Python stderr:', stderr);
        
        // Try to parse error from stdout
        try {
          const errorResult = JSON.parse(stdout);
          return res.status(500).json(errorResult);
        } catch {
          return res.status(500).json({ 
            success: false, 
            error: `Prediction failed. ${stderr || 'Unknown error'}` 
          });
        }
      }

      try {
        // Parse JSON output from Python script
        const result = JSON.parse(stdout);
        res.json(result);
      } catch (parseError) {
        console.error('Failed to parse Python output:', stdout);
        res.status(500).json({ 
          success: false, 
          error: 'Failed to parse prediction results.' 
        });
      }
    });

    python.on('error', (error) => {
      console.error('Python spawn error:', error);
      res.status(500).json({ 
        success: false, 
        error: `Failed to start prediction: ${error.message}. Make sure Python is installed.` 
      });
    });

  } catch (error) {
    console.error('Predict error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || 'Prediction failed.' 
    });
  }
});

// ============================================================
// GET /api/download-results — Download Predictions CSV
// ============================================================

router.get('/download-results', (req, res) => {
  const outputPath = path.join(__dirname, '..', '..', 'outputs', 'predictions.csv');

  if (!fs.existsSync(outputPath)) {
    return res.status(404).json({ 
      success: false, 
      error: 'No prediction results available. Run a prediction first.' 
    });
  }

  res.download(outputPath, 'traffic_predictions.csv', (err) => {
    if (err) {
      console.error('Download error:', err);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to download results.' 
      });
    }
  });
});

// ============================================================
// POST /api/predict-manual — Manual Input Prediction
// ============================================================

router.post('/predict-manual', async (req, res) => {
  try {
    const features = req.body;

    // Validate that we have the required fields
    const requiredFields = [
      'holiday', 'temp', 'rain_1h', 'snow_1h', 'clouds_all',
      'weather_main', 'hour', 'day_of_week', 'month', 'weekend'
    ];
    const missing = requiredFields.filter(f => features[f] === undefined);
    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        error: `Missing fields: ${missing.join(', ')}`
      });
    }

    // Path to Python prediction script
    const pythonScript = path.join(__dirname, '..', '..', 'python', 'predict.py');

    // Convert features to JSON string for Python
    const jsonData = JSON.stringify(features);

    // Spawn Python process in manual mode
    const python = spawn('python', [pythonScript, '--manual', jsonData], {
      cwd: path.join(__dirname, '..', '..'),
      timeout: 120000
    });

    let stdout = '';
    let stderr = '';

    python.stdout.on('data', (data) => { stdout += data.toString(); });
    python.stderr.on('data', (data) => { stderr += data.toString(); });

    python.on('close', (code) => {
      if (code !== 0) {
        console.error('Python stderr:', stderr);
        try {
          const errorResult = JSON.parse(stdout);
          return res.status(500).json(errorResult);
        } catch {
          return res.status(500).json({
            success: false,
            error: `Manual prediction failed. ${stderr || 'Unknown error'}`
          });
        }
      }

      try {
        const result = JSON.parse(stdout);
        res.json(result);
      } catch {
        console.error('Failed to parse Python output:', stdout);
        res.status(500).json({
          success: false,
          error: 'Failed to parse prediction results.'
        });
      }
    });

    python.on('error', (error) => {
      console.error('Python spawn error:', error);
      res.status(500).json({
        success: false,
        error: `Failed to start prediction: ${error.message}. Make sure Python is installed.`
      });
    });

  } catch (error) {
    console.error('Manual predict error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Manual prediction failed.'
    });
  }
});

module.exports = router;
