/**
 * Sidebar Component
 * ==================
 * Collapsible sidebar navigation for mobile screens.
 * Slides in from the left with smooth animation.
 */

import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiHome, HiUpload, HiChartBar, HiInformationCircle, HiX
} from 'react-icons/hi'
import { FaBrain } from 'react-icons/fa'

function Sidebar({ isOpen, onClose }) {
  const location = useLocation()

  const menuItems = [
    { path: '/', label: 'Home', icon: HiHome },
    { path: '/prediction', label: 'Prediction', icon: FaBrain },
    { path: '/analytics', label: 'Analytics', icon: HiChartBar },
    { path: '/about', label: 'Model Info', icon: HiInformationCircle },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Sidebar Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 h-full w-72 bg-[#0c1021]/95 backdrop-blur-xl border-r border-white/5 z-[70] p-6"
          >
            {/* Close Button */}
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-lg font-bold gradient-text">TrafficFlow AI</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <HiX className="text-xl" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-2">
              {menuItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/20'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className={`text-lg ${isActive ? 'text-indigo-400' : ''}`} />
                    {item.label}
                  </Link>
                )
              })}
            </nav>

            {/* Model Status */}
            <div className="absolute bottom-8 left-6 right-6">
              <div className="glass-card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="pulse-dot" />
                  <span className="text-sm text-green-400 font-medium">LSTM Model</span>
                </div>
                <p className="text-xs text-slate-500">
                  2-Layer LSTM • 64 Units • Trained & Ready
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default Sidebar
