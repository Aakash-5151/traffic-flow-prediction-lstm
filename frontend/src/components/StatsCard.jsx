/**
 * StatsCard Component
 * =====================
 * Glassmorphism card with animated counter, icon, and label.
 * Used in the prediction dashboard for key metrics.
 */

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

function StatsCard({ icon: Icon, label, value, suffix = '', color = 'indigo', delay = 0 }) {
  const [displayValue, setDisplayValue] = useState(0)
  const hasAnimated = useRef(false)

  // Color variants for the glow and icon
  const colorMap = {
    indigo: {
      iconBg: 'from-indigo-500 to-violet-600',
      glow: 'stats-glow-indigo',
      text: 'text-indigo-400',
    },
    cyan: {
      iconBg: 'from-cyan-500 to-blue-600',
      glow: 'stats-glow-cyan',
      text: 'text-cyan-400',
    },
    green: {
      iconBg: 'from-green-500 to-emerald-600',
      glow: 'stats-glow-green',
      text: 'text-green-400',
    },
    amber: {
      iconBg: 'from-amber-500 to-orange-600',
      glow: 'stats-glow-amber',
      text: 'text-amber-400',
    },
    rose: {
      iconBg: 'from-rose-500 to-pink-600',
      glow: 'stats-glow-rose',
      text: 'text-rose-400',
    },
  }

  const colors = colorMap[color] || colorMap.indigo

  // Animated counter effect
  useEffect(() => {
    if (hasAnimated.current) return
    if (typeof value !== 'number' || value === 0) {
      setDisplayValue(value)
      return
    }

    hasAnimated.current = true
    const duration = 1500
    const steps = 60
    const stepTime = duration / steps
    const increment = value / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current = Math.min(value, increment * step)
      setDisplayValue(
        Number.isInteger(value) ? Math.round(current) : parseFloat(current.toFixed(2))
      )
      if (step >= steps) {
        setDisplayValue(value)
        clearInterval(timer)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [value])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`glass-card p-5 ${colors.glow}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-2">
            {label}
          </p>
          <p className={`text-2xl font-bold ${colors.text}`}>
            {typeof displayValue === 'number'
              ? displayValue.toLocaleString()
              : displayValue}
            <span className="text-sm font-normal text-slate-500 ml-1">{suffix}</span>
          </p>
        </div>
        <div
          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colors.iconBg} flex items-center justify-center shadow-lg`}
        >
          <Icon className="text-white text-lg" />
        </div>
      </div>
    </motion.div>
  )
}

export default StatsCard
