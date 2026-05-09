/**
 * Traffic Flow Prediction — Backend Server
 * ==========================================
 * Express.js server that handles:
 * - File uploads (CSV datasets)
 * - Python prediction script execution
 * - Serving prediction results
 * 
 * Port: 5000
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// ============================================================
// Middleware
// ============================================================

// Enable CORS for frontend
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST'],
  credentials: true
}));

// Parse JSON bodies
app.use(express.json());

// Serve static files from outputs directory
const outputsDir = path.join(__dirname, '..', 'outputs');
if (!fs.existsSync(outputsDir)) {
  fs.mkdirSync(outputsDir, { recursive: true });
}
app.use('/outputs', express.static(outputsDir));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// ============================================================
// Routes
// ============================================================

const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'running',
    message: 'Traffic Flow Prediction API Server',
    endpoints: {
      upload: 'POST /api/upload',
      predict: 'POST /api/predict',
      download: 'GET /api/download-results'
    }
  });
});

// ============================================================
// Start Server
// ============================================================

app.listen(PORT, () => {
  console.log(`\n🚀 Traffic Prediction Server running on http://localhost:${PORT}`);
  console.log(`📁 Uploads directory: ${uploadsDir}`);
  console.log(`📊 Outputs directory: ${outputsDir}\n`);
});
