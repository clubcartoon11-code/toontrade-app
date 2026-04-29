'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Star, BarChart2 } from 'lucide-react'

const markets = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: '51,240.50',
    change: '+4.82%',
    volume: '2.4B',
    mktCap: '1.01T',
    up: true,
    sparkline: [40, 45, 42, 48, 47, 52, 50, 55, 53, 58, 56, 62],
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: '3,421.18',
    change: '+2.34%',
    volume: '1.2B',
    mktCap: '411B',
    up: true,
    sparkline: [30, 28, 33, 31, 36, 35, 40, 38, 42, 41, 45, 44],
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    price: '182.45',
    change: '-1.12%',
    volume: '680M',
    mktCap: '82B',
    up: false,
    sparkline: [60, 58, 55, 57, 53, 51, 54, 50, 48, 52, 47, 45],
  },
  {
    symbol: 'BNB',
    name: 'BNB',
    price: '612.30',
    change: '+0.87%',
    volume: '420M',
    mktCap: '90B',
    up: true,
    sparkline: [35, 37, 36, 38, 37, 39, 38, 40, 39, 41, 40, 42],
  },
  {
    symbol: 'XRP',
    name: 'Ripple',
    price: '0.8210',
    change: '+5.21%',
    volume: '890M',
    mktCap: '46B',
    up: true,
    sparkline: [20, 22, 24, 28, 26, 30, 32, 36, 38, 42, 44, 48],
  },
  {
    symbol: 'ADA',
    name: 'Cardano',
    price: '0.6120',
    change: '+7.23%',
    volume: '340M',
    mktCap: '22B',
    up: true,
    sparkline: [10, 12, 15, 18, 22, 26, 30, 34, 38, 44, 48, 55],
  },
]

function Sparkline({ data, up }: { data: number[]; up: boolean }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const w = 80
  const h = 32
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / range) * h
    return `${x},${y}`
  })
  const path = `M ${pts.join(' L ')}`
  const area = `M ${pts[0]} L ${pts.join(' L ')} L ${w},${h} L 0,${h} Z`

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={80} height={32} className="overflow-visible">
      <defs>
        <linearGradient id={`sg-${up}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={up ? '#10b981' : '#ef4444'} stopOpacity="0.3" />
          <stop offset="100%" stopColor={up ? '#10b981' : '#ef4444'} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#sg-${up})`} />
      <path d={path} fill="none" stroke={up ? '#10b981' : '#ef4444'} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

export function MarketDashboard() {
  return (
    <section id="markets" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Live Markets</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Market Overview
            </h2>
            <p className="text-slate-400 mt-2">Real-time prices across top cryptocurrencies and assets</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            {['All', 'Crypto', 'Forex', 'Stocks'].map((tab, i) => (
              <button
                key={tab}
                className={`text-sm px-4 py-2 rounded-lg font-mono transition-all ${
                  i === 0
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="glass rounded-2xl border border-white/5 overflow-hidden">
          <div className="grid grid-cols-6 gap-4 px-6 py-3 border-b border-white/5 text-xs font-mono text-slate-500 uppercase tracking-wider">
            <span className="col-span-2">Asset</span>
            <span className="text-right">Price</span>
            <span className="text-right">24h Change</span>
            <span className="text-right hidden md:block">Volume</span>
            <span className="text-right hidden md:block">Chart</span>
          </div>

          {markets.map((market, i) => (
            <motion.div
              key={market.symbol}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
              className="grid grid-cols-6 gap-4 px-6 py-4 border-b border-white/5 last:border-0 cursor-pointer transition-colors group"
            >
              <div className="col-span-2 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-xs font-bold font-mono text-slate-300 border border-white/10 group-hover:border-emerald-500/30 transition-colors">
                  {market.symbol.slice(0, 2)}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{market.symbol}</div>
                  <div className="text-xs text-slate-500">{market.name}</div>
                </div>
                <Star className="w-3.5 h-3.5 text-slate-700 hover:text-yellow-400 cursor-pointer transition-colors ml-auto mr-2" />
              </div>

              <div className="flex items-center justify-end">
                <span className="text-sm font-mono font-semibold text-white">${market.price}</span>
              </div>

              <div className="flex items-center justify-end gap-1">
                {market.up
                  ? <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  : <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                }
                <span className={`text-sm font-mono font-semibold ${market.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {market.change}
                </span>
              </div>

              <div className="hidden md:flex items-center justify-end">
                <span className="text-sm font-mono text-slate-400">${market.volume}</span>
              </div>

              <div className="hidden md:flex items-center justify-end">
                <Sparkline data={market.sparkline} up={market.up} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 text-center">
          <a href="#" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-400 transition-colors font-mono">
            <BarChart2 className="w-4 h-4" />
            View all 200+ markets
          </a>
        </div>
      </div>
    </section>
  )
}
