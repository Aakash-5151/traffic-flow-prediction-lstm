/**
 * Prediction Page
 * ================
 * Direct manual input interface for traffic flow prediction.
 * Users set dataset parameters (weather, time, day, etc.)
 * and get LSTM-based traffic volume predictions.
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ManualPredict from '../components/ManualPredict'

function Prediction() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Prediction <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-slate-400">
            Set the traffic parameters below and predict traffic flow using our LSTM model
          </p>
        </motion.div>

        {/* Manual Prediction Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <ManualPredict />
        </motion.div>
      </div>
    </div>
  )
}

export default Prediction
