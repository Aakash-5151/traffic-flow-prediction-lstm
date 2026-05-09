/**
 * ManualPredict Component
 * ========================
 * Interactive form with sliders and dropdowns for manual
 * traffic prediction. Users set feature values and get
 * a single LSTM prediction.
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import {
  HiLightningBolt, HiSun, HiCloud, HiClock,
  HiCalendar, HiTrendingUp
} from 'react-icons/hi'
import {
  FaTemperatureHigh, FaCloudRain, FaSnowflake,
  FaWind, FaBrain, FaCarSide
} from 'react-icons/fa'

// ============================================================
// Feature configuration for sliders and selects
// ============================================================

const WEATHER_OPTIONS = [
  'Clear', 'Clouds', 'Drizzle', 'Fog', 'Haze',
  'Mist', 'Rain', 'Snow', 'Squall', 'Thunderstorm', 'Smoke'
]

const DAY_OPTIONS = [
  { value: 0, label: 'Monday' },
  { value: 1, label: 'Tuesday' },
  { value: 2, label: 'Wednesday' },
  { value: 3, label: 'Thursday' },
  { value: 4, label: 'Friday' },
  { value: 5, label: 'Saturday' },
  { value: 6, label: 'Sunday' },
]

const MONTH_OPTIONS = [
  { value: 1, label: 'January' }, { value: 2, label: 'February' },
  { value: 3, label: 'March' }, { value: 4, label: 'April' },
  { value: 5, label: 'May' }, { value: 6, label: 'June' },
  { value: 7, label: 'July' }, { value: 8, label: 'August' },
  { value: 9, label: 'September' }, { value: 10, label: 'October' },
  { value: 11, label: 'November' }, { value: 12, label: 'December' },
]

// ============================================================
// Custom Slider Component
// ============================================================

function Slider({ label, icon: Icon, value, min, max, step, unit, color, onChange }) {
  const percent = ((value - min) / (max - min)) * 100
  return (
    <div className="glass-card p-4 hover:transform-none">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon className={`text-sm ${color}`} />
          <span className="text-xs font-medium text-slate-300">{label}</span>
        </div>
        <span className={`text-sm font-bold ${color}`}>
          {value}{unit}
        </span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="custom-slider w-full"
        />
        {/* Track fill */}
        <div
          className="absolute top-1/2 left-0 h-1.5 rounded-full pointer-events-none -translate-y-1/2"
          style={{
            width: `${percent}%`,
            background: `linear-gradient(90deg, #6366f1, #8b5cf6)`,
          }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-slate-600">{min}{unit}</span>
        <span className="text-[10px] text-slate-600">{max}{unit}</span>
      </div>
    </div>
  )
}

// ============================================================
// Custom Select Component
// ============================================================

function Select({ label, icon: Icon, value, options, color, onChange }) {
  return (
    <div className="glass-card p-4 hover:transform-none">
      <div className="flex items-center gap-2 mb-3">
        <Icon className={`text-sm ${color}`} />
        <span className="text-xs font-medium text-slate-300">{label}</span>
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all appearance-none cursor-pointer"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%236366f1'%3E%3Cpath fill-rule='evenodd' d='M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 12px center',
          backgroundSize: '16px',
        }}
      >
        {options.map((opt) => (
          <option
            key={typeof opt === 'object' ? opt.value : opt}
            value={typeof opt === 'object' ? opt.value : opt}
            className="bg-[#131830] text-white"
          >
            {typeof opt === 'object' ? opt.label : opt}
          </option>
        ))}
      </select>
    </div>
  )
}

// ============================================================
// Toggle Switch Component
// ============================================================

function Toggle({ label, icon: Icon, value, color, onChange }) {
  return (
    <div className="glass-card p-4 hover:transform-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className={`text-sm ${color}`} />
          <span className="text-xs font-medium text-slate-300">{label}</span>
        </div>
        <button
          onClick={() => onChange(value ? 0 : 1)}
          className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
            value ? 'bg-indigo-500' : 'bg-white/10'
          }`}
        >
          <div
            className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${
              value ? 'left-6' : 'left-0.5'
            }`}
          />
        </button>
      </div>
      <p className="text-[10px] text-slate-600 mt-2">
        {value ? 'Yes' : 'No'}
      </p>
    </div>
  )
}

// ============================================================
// Main ManualPredict Component
// ============================================================

export default function ManualPredict() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)

  // Feature state with sensible defaults
  const [features, setFeatures] = useState({
    holiday: 0,
    temp: 20,
    rain_1h: 0,
    snow_1h: 0,
    clouds_all: 40,
    weather_main: 'Clear',
    hour: 12,
    day_of_week: 0,
    month: 6,
    weekend: 0,
  })

  const update = (key, val) => {
    setFeatures((prev) => ({ ...prev, [key]: val }))
    // Auto-set weekend if day >= 5
    if (key === 'day_of_week') {
      setFeatures((prev) => ({ ...prev, [key]: val, weekend: parseInt(val) >= 5 ? 1 : 0 }))
    }
  }

  // Run manual prediction
  const handlePredict = async () => {
    setIsLoading(true)
    setResult(null)
    try {
      const { data } = await axios.post('/api/predict-manual', features)
      if (data.success) {
        setResult(data)
        toast.success('Prediction generated!')
      } else {
        toast.error(data.error || 'Prediction failed.')
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Prediction failed.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-2"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
          <FaBrain className="text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Manual Traffic Prediction</h3>
          <p className="text-xs text-slate-500">Adjust parameters below and predict traffic flow</p>
        </div>
      </motion.div>

      {/* Input Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {/* Sliders */}
        <Slider
          label="Temperature" icon={FaTemperatureHigh} unit="°C" color="text-amber-400"
          value={features.temp} min={-30} max={45} step={1}
          onChange={(v) => update('temp', v)}
        />
        <Slider
          label="Hour of Day" icon={HiClock} unit="h" color="text-indigo-400"
          value={features.hour} min={0} max={23} step={1}
          onChange={(v) => update('hour', v)}
        />
        <Slider
          label="Rain (1h)" icon={FaCloudRain} unit="mm" color="text-blue-400"
          value={features.rain_1h} min={0} max={100} step={0.5}
          onChange={(v) => update('rain_1h', v)}
        />
        <Slider
          label="Snow (1h)" icon={FaSnowflake} unit="mm" color="text-cyan-300"
          value={features.snow_1h} min={0} max={50} step={0.5}
          onChange={(v) => update('snow_1h', v)}
        />
        <Slider
          label="Cloud Cover" icon={HiCloud} unit="%" color="text-slate-400"
          value={features.clouds_all} min={0} max={100} step={1}
          onChange={(v) => update('clouds_all', v)}
        />

        {/* Selects */}
        <Select
          label="Weather Condition" icon={HiSun} color="text-yellow-400"
          value={features.weather_main} options={WEATHER_OPTIONS}
          onChange={(v) => update('weather_main', v)}
        />
        <Select
          label="Day of Week" icon={HiCalendar} color="text-green-400"
          value={features.day_of_week}
          options={DAY_OPTIONS}
          onChange={(v) => update('day_of_week', parseInt(v))}
        />
        <Select
          label="Month" icon={HiCalendar} color="text-rose-400"
          value={features.month}
          options={MONTH_OPTIONS}
          onChange={(v) => update('month', parseInt(v))}
        />

        {/* Toggles */}
        <Toggle
          label="Holiday" icon={HiSun} color="text-orange-400"
          value={features.holiday}
          onChange={(v) => update('holiday', v)}
        />
        <Toggle
          label="Weekend" icon={FaCarSide} color="text-purple-400"
          value={features.weekend}
          onChange={(v) => update('weekend', v)}
        />
      </motion.div>

      {/* Predict Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center"
      >
        <button
          onClick={handlePredict}
          disabled={isLoading}
          className="neon-button px-10 py-3.5 text-base flex items-center gap-3 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Predicting...
            </>
          ) : (
            <>
              <HiLightningBolt className="text-lg" />
              Predict Traffic Volume
            </>
          )}
        </button>
      </motion.div>

      {/* Result Card */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="glass-card overflow-hidden"
          >
            {/* Gradient top accent */}
            <div
              className="h-1.5"
              style={{ background: `linear-gradient(90deg, ${result.levelColor}, ${result.levelColor}88, transparent)` }}
            />

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Main Prediction */}
                <div className="md:col-span-1 text-center md:text-left">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Predicted Volume</p>
                  <p className="text-5xl font-black" style={{ color: result.levelColor }}>
                    {Math.round(result.predictedVolume).toLocaleString()}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: result.levelColor + '20', color: result.levelColor }}>
                    <HiTrendingUp /> {result.trafficLevel} Traffic
                  </div>
                </div>

                {/* Insights */}
                <div className="md:col-span-2">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Prediction Insights</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: 'Weather', value: result.insights.weather, icon: '🌤️' },
                      { label: 'Time', value: result.insights.timeOfDay, icon: '🕐' },
                      { label: 'Day Type', value: result.insights.dayType, icon: '📅' },
                      { label: 'Rush Hour', value: result.isRushHour ? 'Yes' : 'No', icon: '🚗' },
                    ].map((insight) => (
                      <div key={insight.label} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                        <span className="text-lg block mb-1">{insight.icon}</span>
                        <p className="text-[10px] text-slate-500">{insight.label}</p>
                        <p className="text-sm font-semibold text-white">{insight.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
