/**
 * Footer Component
 * ==================
 * Professional footer with project info, tech stack,
 * and navigation links.
 */

import { FaTrafficLight, FaGithub, FaPython, FaReact, FaNodeJs } from 'react-icons/fa'
import { SiTensorflow } from 'react-icons/si'
import { Link } from 'react-router-dom'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 bg-[#070a14]">
      {/* Gradient top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <FaTrafficLight className="text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  Traffic<span className="text-indigo-400">Flow</span> AI
                </h3>
                <p className="text-xs text-slate-500">Deep Learning Prediction System</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              An AI-powered traffic flow prediction system built using LSTM deep learning networks.
              Designed for intelligent transportation management and smart city infrastructure.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Navigate
            </h4>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Dashboard' },
                { to: '/prediction', label: 'Predictions' },
                { to: '/analytics', label: 'Analytics' },
                { to: '/about', label: 'About LSTM' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                { icon: SiTensorflow, label: 'TensorFlow', color: 'text-orange-400' },
                { icon: FaPython, label: 'Python', color: 'text-yellow-400' },
                { icon: FaNodeJs, label: 'Node.js', color: 'text-green-400' },
                { icon: FaReact, label: 'React', color: 'text-cyan-400' },
              ].map((tech) => (
                <div
                  key={tech.label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5"
                >
                  <tech.icon className={`text-sm ${tech.color}`} />
                  <span className="text-xs text-slate-400">{tech.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {currentYear} Traffic Flow Prediction Using LSTM — Final Year Project
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-600">Built with Deep Learning & ❤️</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
