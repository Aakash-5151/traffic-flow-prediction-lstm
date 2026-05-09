/**
 * App.jsx — Main Application Shell
 * =================================
 * Contains the layout with sidebar navigation,
 * routing to all pages, and global state management.
 */

import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Prediction from './pages/Prediction'
import Analytics from './pages/Analytics'
import About from './pages/About'

function App() {
  // Global state shared across pages
  const [predictionData, setPredictionData] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0b1120] grid-pattern">
      {/* Top Navigation */}
      <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <main className="transition-all duration-300">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/prediction"
            element={<Prediction />}
          />
          <Route
            path="/analytics"
            element={<Analytics predictionData={predictionData} />}
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
