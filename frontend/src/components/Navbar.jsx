/**
 * Navbar Component
 * =================
 * Fixed top navigation bar with gradient background,
 * navigation links, and responsive hamburger menu.
 */

import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HiMenuAlt3 } from 'react-icons/hi'
import { FaTrafficLight } from 'react-icons/fa'

function Navbar({ onMenuToggle }) {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)

  // Detect scroll for background effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/prediction', label: 'Prediction' },
    { path: '/analytics', label: 'Analytics' },
    { path: '/about', label: 'Model Info' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0e1a]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-indigo-500/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-shadow">
                <FaTrafficLight className="text-white text-lg" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-[#0a0e1a] animate-pulse" />
            </div>
            <div>
              <h1 className="text-base font-bold text-white tracking-tight">
                Traffic<span className="text-indigo-400">Flow</span>
              </h1>
              <p className="text-[10px] text-slate-500 -mt-0.5">AI Prediction</p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'bg-indigo-500/15 text-indigo-400 shadow-inner'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Live Status + Mobile Menu */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
              <div className="pulse-dot" />
              <span className="text-xs text-green-400 font-medium">Model Active</span>
            </div>
            <button
              onClick={onMenuToggle}
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <HiMenuAlt3 className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
