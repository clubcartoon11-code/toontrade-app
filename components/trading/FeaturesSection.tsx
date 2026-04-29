'use client'

import { motion } from 'framer-motion'
import {
  Brain,
  LineChart,
  Shield,
  Zap,
  BarChart2,
  Bell,
  Wallet,
  Code2,
} from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Signals',
    description: 'Machine learning models analyze market patterns and deliver high-probability trading signals in real time.',
    color: 'from-purple-500 to-purple-700',
    glow: 'group-hover:shadow-purple-500/20',
  },
  {
    icon: LineChart,
    title: 'Advanced Charting',
    description: 'Professional TradingView-grade charts with 100+ indicators, multi-timeframe analysis, and drawing tools.',
    color: 'from-emerald-500 to-emerald-700',
    glow: 'group-hover:shadow-emerald-500/20',
  },
  {
    icon: Zap,
    title: 'Lightning Execution',
    description: 'Sub-millisecond order execution with smart routing to get the best price across multiple liquidity pools.',
    color: 'from-yellow-500 to-orange-600',
    glow: 'group-hover:shadow-yellow-500/20',
  },
  {
    icon: Shield,
    title: 'Bank-Grade Security',
    description: 'Multi-layer security with cold storage, 2FA, biometrics, and real-time fraud monitoring 24/7.',
    color: 'from-blue-500 to-blue-700',
    glow: 'group-hover:shadow-blue-500/20',
  },
  {
    icon: Bell,
    title: 'Smart Alerts',
    description: 'Custom price alerts, volatility notifications, and portfolio alerts delivered via email, SMS, or push.',
    color: 'from-pink-500 to-rose-600',
    glow: 'group-hover:shadow-pink-500/20',
  },
  {
    icon: BarChart2,
    title: 'Portfolio Analytics',
    description: 'Real-time P&L tracking, risk metrics, correlation analysis, and tax-ready reports for all your trades.',
    color: 'from-teal-500 to-cyan-600',
    glow: 'group-hover:shadow-teal-500/20',
  },
  {
    icon: Wallet,
    title: 'Multi-Asset Wallet',
    description: 'One unified wallet for crypto, stablecoins, and tokenized stocks. Seamless transfers and DeFi access.',
    color: 'from-indigo-500 to-violet-600',
    glow: 'group-hover:shadow-indigo-500/20',
  },
  {
    icon: Code2,
    title: 'Trading API',
    description: 'RESTful and WebSocket API for algorithmic trading. Build and deploy custom bots with our SDK.',
    color: 'from-slate-500 to-slate-700',
    glow: 'group-hover:shadow-slate-500/20',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/20 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Features</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            Everything You Need to
            <br />
            <span className="text-gradient-green">Trade at the Edge</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Professional tools trusted by over 3 million traders worldwide. From beginner to institutional.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -4 }}
                className={`group relative glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 cursor-pointer hover:shadow-2xl ${feature.glow}`}
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2 text-sm">{feature.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
