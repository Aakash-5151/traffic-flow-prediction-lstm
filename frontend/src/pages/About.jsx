/**
 * About Page — LSTM Model Information
 * =====================================
 * Educational section explaining:
 * - What is LSTM
 * - Why LSTM for time-series
 * - Memory cells & gates
 * - Model architecture details
 */

import { motion } from 'framer-motion'
import { FaBrain, FaMemory, FaNetworkWired, FaCogs } from 'react-icons/fa'
import { HiLightningBolt, HiChip, HiDatabase, HiAcademicCap } from 'react-icons/hi'

function About() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
      opacity: 1, y: 0,
      transition: { delay: i * 0.1, duration: 0.5 },
    }),
  }

  const gates = [
    {
      name: 'Forget Gate',
      icon: '🚪',
      color: 'from-rose-500 to-pink-600',
      desc: 'Decides what information to discard from the cell state. Uses a sigmoid function to output values between 0 (forget) and 1 (keep).',
      formula: 'f_t = σ(W_f · [h_{t-1}, x_t] + b_f)',
    },
    {
      name: 'Input Gate',
      icon: '📥',
      color: 'from-indigo-500 to-violet-600',
      desc: 'Determines what new information to store. Combines a sigmoid layer (what to update) with a tanh layer (candidate values).',
      formula: 'i_t = σ(W_i · [h_{t-1}, x_t] + b_i)',
    },
    {
      name: 'Output Gate',
      icon: '📤',
      color: 'from-cyan-500 to-blue-600',
      desc: 'Controls what the cell outputs. Filters the cell state through sigmoid and tanh to produce the hidden state.',
      formula: 'o_t = σ(W_o · [h_{t-1}, x_t] + b_o)',
    },
  ]

  const modelDetails = [
    { label: 'Architecture', value: 'Sequential (Stacked LSTM)', icon: FaNetworkWired },
    { label: 'Layer 1', value: 'LSTM — 64 units, return_sequences=True', icon: FaBrain },
    { label: 'Dropout 1', value: '20% dropout rate', icon: FaCogs },
    { label: 'Layer 2', value: 'LSTM — 64 units', icon: FaBrain },
    { label: 'Dropout 2', value: '20% dropout rate', icon: FaCogs },
    { label: 'Output', value: 'Dense — 1 unit (linear)', icon: HiLightningBolt },
    { label: 'Input Shape', value: '(24 timesteps, 11 features)', icon: HiDatabase },
    { label: 'Loss Function', value: 'Mean Squared Error (MSE)', icon: HiChip },
  ]

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeIn} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-4">
            <HiAcademicCap className="text-indigo-400" />
            <span className="text-sm text-indigo-300 font-medium">Deep Learning Education</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Understanding <span className="gradient-text">LSTM Networks</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Learn how Long Short-Term Memory networks power our traffic prediction system
          </p>
        </motion.div>

        {/* What is LSTM */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <motion.div variants={fadeIn} className="glass-card p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0 shadow-lg">
                <FaBrain className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">What is LSTM?</h2>
                <p className="text-slate-400 leading-relaxed">
                  <strong className="text-indigo-400">Long Short-Term Memory (LSTM)</strong> is a specialized type of 
                  Recurrent Neural Network (RNN) designed to learn long-term dependencies in sequential data. 
                  Unlike standard RNNs that suffer from the vanishing gradient problem, LSTMs use a gating 
                  mechanism to selectively remember or forget information over extended time periods.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {[
                { title: 'Sequential Learning', desc: 'Processes data one timestep at a time, maintaining internal memory of past observations.', icon: '🔄' },
                { title: 'Long-term Memory', desc: 'Can remember patterns from hundreds of timesteps ago, crucial for traffic cycles.', icon: '🧠' },
                { title: 'Adaptive Forgetting', desc: 'Learns which information is relevant and which can be safely discarded.', icon: '✂️' },
              ].map((item) => (
                <div key={item.title} className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-2xl mb-2 block">{item.icon}</span>
                  <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* Why LSTM for Traffic */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <motion.div variants={fadeIn} className="glass-card p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              Why LSTM for <span className="gradient-text">Traffic Prediction?</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Temporal Patterns', desc: 'Traffic follows daily, weekly, and seasonal cycles. LSTM excels at capturing these repeating patterns over various time scales.' },
                { title: 'Weather Sensitivity', desc: 'Traffic volume is heavily influenced by weather conditions. LSTM learns complex relationships between weather features and traffic flow.' },
                { title: 'Rush Hour Learning', desc: 'Morning and evening rush hours create predictable spikes. The model learns these recurring congestion patterns.' },
                { title: 'Non-linear Relationships', desc: 'Traffic dynamics are inherently non-linear. LSTM can model complex interactions between time, weather, holidays, and traffic.' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* Memory Cells & Gates */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <motion.div variants={fadeIn}>
            <h2 className="text-2xl font-bold text-white mb-6 text-center">
              LSTM <span className="gradient-text">Memory Gates</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {gates.map((gate, i) => (
                <motion.div key={gate.name} custom={i} variants={fadeIn} className="glass-card p-6 text-center">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gate.color} flex items-center justify-center mx-auto mb-4 shadow-lg text-2xl`}>
                    {gate.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{gate.name}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{gate.desc}</p>
                  <code className="inline-block px-3 py-1.5 rounded-lg bg-black/30 text-xs text-indigo-300 font-mono">
                    {gate.formula}
                  </code>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* Model Architecture */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.div variants={fadeIn} className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <FaMemory className="text-xl text-indigo-400" />
              <h2 className="text-2xl font-bold text-white">Our Model Architecture</h2>
            </div>
            <div className="space-y-3">
              {modelDetails.map((detail, i) => {
                const Icon = detail.icon
                return (
                  <motion.div
                    key={detail.label} custom={i} variants={fadeIn}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                      <Icon className="text-indigo-400" />
                    </div>
                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="text-sm font-medium text-slate-300">{detail.label}</span>
                      <span className="text-sm text-slate-400 font-mono">{detail.value}</span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-indigo-500/5 to-violet-500/5 border border-indigo-500/10">
              <p className="text-sm text-slate-300">
                <strong className="text-indigo-400">Training:</strong> The model was trained on historical traffic data 
                with weather conditions, time features, and holiday indicators. It uses 24 consecutive timesteps 
                to predict the traffic volume at the next time point.
              </p>
            </div>
          </motion.div>
        </motion.section>
      </div>
    </div>
  )
}

export default About
