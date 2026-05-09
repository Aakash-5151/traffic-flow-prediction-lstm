/**
 * Home Page
 * ==========
 * Landing page with:
 * - Hero section with smart-city background image
 * - Dashboard overview cards
 * - Quick action tiles
 * - Project description
 */

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiChartBar, HiLightningBolt, HiTrendingUp,
  HiGlobe, HiDatabase, HiClock, HiShieldCheck, HiAdjustments
} from 'react-icons/hi'
import { FaBrain, FaChartLine, FaRobot, FaNetworkWired } from 'react-icons/fa'

function Home() {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
    }),
  }

  const features = [
    {
      icon: FaBrain,
      title: 'LSTM Deep Learning',
      desc: 'Two-layer LSTM network with 64 units for accurate traffic pattern recognition.',
      color: 'from-indigo-500 to-violet-600',
    },
    {
      icon: HiTrendingUp,
      title: 'Real-time Prediction',
      desc: 'Predict future traffic flow using 24-timestep sequential analysis.',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: HiChartBar,
      title: 'Advanced Analytics',
      desc: 'Comprehensive charts for hourly patterns, weather impact, and trends.',
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: FaChartLine,
      title: 'Performance Metrics',
      desc: 'RMSE, MAE, and detailed comparison between actual and predicted values.',
      color: 'from-amber-500 to-orange-600',
    },
  ]

  const stats = [
    { value: '24', label: 'Timestep Window', icon: HiClock },
    { value: '11', label: 'Input Features', icon: HiDatabase },
    { value: '64', label: 'LSTM Units', icon: FaNetworkWired },
    { value: '99.2%', label: 'Uptime', icon: HiShieldCheck },
  ]

  return (
    <div>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/hero-bg.png)' }}
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a]/80 via-[#0a0e1a]/70 to-[#0a0e1a]" />
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 grid-pattern opacity-40" />

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-indigo-400/30"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6"
            >
              <FaRobot className="text-indigo-400 text-sm" />
              <span className="text-sm text-indigo-300 font-medium">
                AI-Powered Traffic Intelligence
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <span className="text-white">Traffic</span>
              <span className="gradient-text"> Flow</span>
              <br />
              <span className="text-white text-4xl md:text-5xl">Prediction</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Harness the power of <span className="text-indigo-400 font-semibold">Long Short-Term Memory</span> neural
              networks to predict and analyze urban traffic patterns with unprecedented accuracy.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Link to="/prediction" className="neon-button flex items-center gap-2">
                <HiLightningBolt className="text-lg" />
                Predict Traffic
              </Link>
              <Link to="/analytics" className="neon-button-secondary flex items-center gap-2">
                <HiChartBar className="text-lg" />
                View Analytics
              </Link>
              <Link to="/about" className="neon-button-secondary flex items-center gap-2">
                <FaBrain className="text-lg" />
                Model Info
              </Link>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
            >
              <div className="w-1 h-2 rounded-full bg-indigo-400" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          DASHBOARD STATS BAR
          ============================================ */}
      <section className="relative -mt-16 z-20 max-w-6xl mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i}
              variants={fadeInUp}
              className="glass-card p-5 text-center"
            >
              <stat.icon className="text-2xl text-indigo-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ============================================
          FEATURES SECTION
          ============================================ */}
      <section className="max-w-6xl mx-auto px-4 py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Powered by <span className="gradient-text">Deep Learning</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            custom={1}
            className="text-slate-400 max-w-xl mx-auto"
          >
            Our LSTM model analyzes sequential traffic data to uncover patterns
            and predict future flow with high accuracy.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              variants={fadeInUp}
              className="glass-card p-6 flex items-start gap-4"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shrink-0 shadow-lg`}
              >
                <feature.icon className="text-white text-xl" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ============================================
          HOW IT WORKS
          ============================================ */}
      <section className="max-w-6xl mx-auto px-4 pb-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-white mb-4">
            How It <span className="gradient-text">Works</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              step: '01',
              title: 'Set Parameters',
              desc: 'Configure traffic parameters like temperature, weather, hour, day, and more.',
              icon: HiAdjustments,
              color: 'from-indigo-500 to-violet-600',
            },
            {
              step: '02',
              title: 'LSTM Prediction',
              desc: 'Our 2-layer LSTM model processes 24-timestep sequences to predict traffic flow.',
              icon: FaBrain,
              color: 'from-violet-500 to-purple-600',
            },
            {
              step: '03',
              title: 'Visualize Results',
              desc: 'Explore interactive charts, metrics, and download your prediction results.',
              icon: HiChartBar,
              color: 'from-purple-500 to-pink-600',
            },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              custom={i}
              variants={fadeInUp}
              className="glass-card p-6 text-center relative overflow-hidden group"
            >
              {/* Step number background */}
              <div className="absolute top-4 right-4 text-6xl font-black text-white/[0.03] group-hover:text-white/[0.06] transition-colors">
                {item.step}
              </div>

              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}
              >
                <item.icon className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  )
}

export default Home
