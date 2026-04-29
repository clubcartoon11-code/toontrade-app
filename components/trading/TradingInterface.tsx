'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpDown, Minus, Plus, ChevronDown } from 'lucide-react'

export function TradingInterface() {
  const [side, setSide] = useState<'buy' | 'sell'>('buy')
  const [amount, setAmount] = useState('0.12')
  const [orderType, setOrderType] = useState('Market')

  const price = 51240.5
  const total = (parseFloat(amount || '0') * price).toFixed(2)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass rounded-2xl border border-white/5 p-5 w-full max-w-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-yellow-500 flex items-center justify-center text-xs font-bold text-white">B</div>
          <span className="font-semibold text-white text-sm">BTC/USDT</span>
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </div>
        <div className="text-xs text-slate-500 font-mono">
          Avail: <span className="text-white">12,450 USDT</span>
        </div>
      </div>

      <div className="flex rounded-xl overflow-hidden mb-4 border border-white/10">
        <button
          onClick={() => setSide('buy')}
          className={`flex-1 py-2.5 text-sm font-semibold transition-all ${
            side === 'buy' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          Buy
        </button>
        <button
          onClick={() => setSide('sell')}
          className={`flex-1 py-2.5 text-sm font-semibold transition-all ${
            side === 'sell' ? 'bg-red-500 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          Sell
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        {['Market', 'Limit', 'Stop'].map((type) => (
          <button
            key={type}
            onClick={() => setOrderType(type)}
            className={`flex-1 text-xs py-1.5 rounded-lg font-mono transition-all ${
              orderType === type
                ? 'glass-green text-emerald-400'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <div className="glass rounded-xl px-4 py-3">
          <div className="text-xs text-slate-500 mb-1 font-mono">Price (USDT)</div>
          <div className="flex items-center justify-between">
            <span className="font-mono font-semibold text-white text-sm">
              {price.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500 font-mono">Market</span>
          </div>
        </div>

        <div className="glass rounded-xl px-4 py-3">
          <div className="text-xs text-slate-500 mb-1 font-mono">Amount (BTC)</div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAmount(String(Math.max(0.001, parseFloat(amount) - 0.01).toFixed(3)))}
              className="w-6 h-6 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white"
            >
              <Minus className="w-3 h-3" />
            </button>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="flex-1 bg-transparent text-center font-mono font-semibold text-white text-sm outline-none"
            />
            <button
              onClick={() => setAmount(String((parseFloat(amount) + 0.01).toFixed(3)))}
              className="w-6 h-6 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="flex gap-1">
          {['25%', '50%', '75%', '100%'].map((pct) => (
            <button
              key={pct}
              className="flex-1 text-xs py-1.5 rounded-lg glass text-slate-500 hover:text-emerald-400 hover:border-emerald-500/30 border border-transparent transition-all font-mono"
            >
              {pct}
            </button>
          ))}
        </div>

        <div className="glass rounded-xl px-4 py-3 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-mono">Total (USDT)</span>
          <span className="font-mono font-bold text-white">${parseFloat(total).toLocaleString()}</span>
        </div>
      </div>

      <button
        className={`w-full mt-4 py-3.5 rounded-xl font-semibold text-white transition-all duration-200 shadow-lg flex items-center justify-center gap-2 ${
          side === 'buy'
            ? 'bg-emerald-500 hover:bg-emerald-400 shadow-emerald-500/30 hover:shadow-emerald-500/50'
            : 'bg-red-500 hover:bg-red-400 shadow-red-500/30 hover:shadow-red-500/50'
        } hover:scale-[1.02]`}
      >
        <ArrowUpDown className="w-4 h-4" />
        {side === 'buy' ? 'Buy BTC' : 'Sell BTC'}
      </button>

      <div className="mt-3 flex justify-between text-xs text-slate-600 font-mono">
        <span>Fee: 0.1%</span>
        <span>Spread: 0.02%</span>
        <span>Slippage: ~0%</span>
      </div>
    </motion.div>
  )
}
