# Traffic Flow Prediction Using LSTM

> An AI-powered traffic flow prediction system built with Deep Learning (LSTM), React, Node.js, and TensorFlow/Keras.

## 🚀 Overview

This application allows users to upload traffic datasets and predict future traffic flow using a pre-trained **Long Short-Term Memory (LSTM)** neural network. It features a modern AI-dashboard interface with interactive charts, real-time predictions, and comprehensive analytics.

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React + Tailwind CSS + Framer Motion + Recharts |
| **Backend** | Node.js + Express.js |
| **ML Engine** | Python + TensorFlow/Keras |
| **Model** | 2-Layer Stacked LSTM (64 units) |

## 📁 Project Structure

```
├── frontend/          # React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── App.jsx      # Main app with routing
│   │   └── index.css    # Global styles
│   └── public/          # Static assets
├── backend/           # Node.js Express server
│   ├── server.js      # Server entry point
│   ├── routes/api.js  # API endpoints
│   └── uploads/       # Uploaded CSV files
├── python/            # Python prediction engine
│   ├── predict.py     # LSTM prediction script
│   └── requirements.txt
├── traffic_lstm_model.keras/  # Trained LSTM model
└── outputs/           # Prediction results
```

## 🛠️ Setup & Installation

### Prerequisites
- **Node.js** (v18+)
- **Python** (v3.9+)
- **npm** or **yarn**

### 1. Install Python Dependencies
```bash
cd python
pip install -r requirements.txt
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 4. Start the Application

**Terminal 1 — Backend:**
```bash
cd backend
npm start
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`  
The backend API runs on `http://localhost:5000`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload CSV dataset |
| POST | `/api/predict` | Run LSTM prediction |
| GET | `/api/download-results` | Download predictions CSV |

## 📊 Required Dataset Columns

| Column | Type | Description |
|--------|------|-------------|
| `holiday` | int | 0 = No, 1 = Yes |
| `temp` | float | Temperature |
| `rain_1h` | float | Rain in last hour (mm) |
| `snow_1h` | float | Snow in last hour (mm) |
| `clouds_all` | int | Cloud coverage (%) |
| `weather_main` | string | Weather category |
| `hour` | int | Hour of day (0-23) |
| `day_of_week` | int | Day (0=Mon, 6=Sun) |
| `month` | int | Month (1-12) |
| `weekend` | int | 0 = Weekday, 1 = Weekend |

**Optional:** Include `traffic_volume` for actual vs predicted comparison.

## 🧠 Model Architecture

```
Input (24 timesteps × 11 features)
    ↓
LSTM Layer 1 (64 units, return_sequences=True)
    ↓
Dropout (20%)
    ↓
LSTM Layer 2 (64 units)
    ↓
Dropout (20%)
    ↓
Dense Layer (1 unit, linear activation)
    ↓
Output (Traffic Volume Prediction)
```

## 📝 License

This project is built for educational purposes — Final Year Project.
