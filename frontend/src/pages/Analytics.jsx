/**
 * Analytics Page
 * ===============
 * Detailed traffic analytics with multiple chart types:
 * - Hourly traffic analysis
 * - Weather impact
 * - Daily patterns
 * - Peak hour congestion
 */

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, Radar, Legend, ComposedChart, Area, Line
} from 'recharts'
import { HiChartBar, HiUpload } from 'react-icons/hi'
import { FaCloudSun, FaClock, FaCalendarDay } from 'react-icons/fa'

function Analytics({ predictionData }) {
  const a = predictionData?.analytics

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div className="bg-[#0f172a]/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="text-xs text-slate-400 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm font-medium" style={{ color: p.color }}>
            {p.name}: {p.value?.toLocaleString()}
          </p>
        ))}
      </div>
    )
  }

  if (!a) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-16 text-center">
            <HiChartBar className="text-5xl text-indigo-500/30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Analytics Available</h3>
            <p className="text-slate-400 text-sm mb-6">Run a prediction first to see detailed analytics.</p>
            <Link to="/prediction" className="neon-button inline-flex items-center gap-2"><HiChartBar /> Run Prediction</Link>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Traffic <span className="gradient-text">Analytics</span>
          </h1>
          <p className="text-slate-400">Detailed analysis of traffic patterns and predictions</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Hourly Traffic Analysis */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
            <div className="flex items-center gap-2 mb-1">
              <FaClock className="text-indigo-400" />
              <h3 className="text-lg font-semibold text-white">Hourly Traffic</h3>
            </div>
            <p className="text-xs text-slate-500 mb-6">Average traffic volume by hour of day</p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={a.hourlyAnalysis}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="hour" stroke="#475569" tick={{ fontSize: 11 }} />
                <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="avgTraffic" name="Avg Traffic" fill="url(#barGrad)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Weather Impact */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
            <div className="flex items-center gap-2 mb-1">
              <FaCloudSun className="text-cyan-400" />
              <h3 className="text-lg font-semibold text-white">Weather Impact</h3>
            </div>
            <p className="text-xs text-slate-500 mb-6">How weather conditions affect traffic volume</p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={a.weatherImpact} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" stroke="#475569" tick={{ fontSize: 11 }} />
                <YAxis dataKey="weather" type="category" stroke="#475569" tick={{ fontSize: 11 }} width={80} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="avgTraffic" name="Avg Traffic" fill="#06b6d4" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Daily Pattern */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
            <div className="flex items-center gap-2 mb-1">
              <FaCalendarDay className="text-green-400" />
              <h3 className="text-lg font-semibold text-white">Daily Patterns</h3>
            </div>
            <p className="text-xs text-slate-500 mb-6">Traffic volume by day of week</p>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={a.dailyPattern} cx="50%" cy="50%" outerRadius="70%">
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis tick={{ fill: '#475569', fontSize: 10 }} />
                <Radar name="Avg Traffic" dataKey="avgTraffic" stroke="#22c55e" fill="#22c55e" fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Peak Hour Congestion */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
            <div className="flex items-center gap-2 mb-1">
              <HiChartBar className="text-amber-400" />
              <h3 className="text-lg font-semibold text-white">Peak Congestion</h3>
            </div>
            <p className="text-xs text-slate-500 mb-6">Min, mean, and max traffic by hour</p>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={a.peakCongestion}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="hour" stroke="#475569" tick={{ fontSize: 11 }} />
                <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="max" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" name="Max" />
                <Line type="monotone" dataKey="mean" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Mean" />
                <Area type="monotone" dataKey="min" fill="rgba(6,182,212,0.1)" stroke="#06b6d4" name="Min" />
              </ComposedChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
