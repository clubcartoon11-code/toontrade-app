'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'

const tickers = [
  { symbol: 'BTC/USDT', price: '51,240.50', change: '+4.82%', up: true },
  { symbol: 'ETH/USDT', price: '3,421.18', change: '+2.34%', up: true },
  { symbol: 'SOL/USDT', price: '182.45', change: '-1.12%', up: false },
  { symbol: 'BNB/USDT', price: '612.30', change: '+0.87%', up: true },
  { symbol: 'XRP/USDT', price: '0.8210', change: '+5.21%', up: true },
  { symbol: 'AAPL', price: '189.42', change: '+1.34%', up: true },
  { symbol: 'TSLA', price: '248.60', change: '-2.10%', up: false },
  { symbol: 'NVDA', price: '875.40', change: '+3.45%', up: true },
  { symbol: 'EUR/USD', price: '1.0841', change: '-0.22%', up: false },
  { symbol: 'GOLD', price: '2,345.80', change: '+0.65%', up: true },
  { symbol: 'ADA/USDT', price: '0.6120', change: '+7.23%', up: true },
  { symbol: 'DOGE/USDT', price: '0.1845', change: '-3.10%', up: false },
]

const doubled = [...tickers, ...tickers]

export function MarketTicker() {
  return (
    <div className="w-full overflow-hidden border-y border-white/5 bg-black/20 py-3">
      <div className="flex animate-ticker whitespace-nowrap" style={{ width: 'max-content' }}>
        {doubled.map((ticker, i) => (
          <div key={i} className="flex items-center gap-2 px-6">
            <span className="text-xs font-mono font-semibold text-slate-300">{ticker.symbol}</span>
            <span className="text-xs font-mono text-white">${ticker.price}</span>
            <span className={`text-xs font-mono flex items-center gap-0.5 ${ticker.up ? 'text-emerald-400' : 'text-red-400'}`}>
              {ticker.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {ticker.change}
            </span>
            <span className="text-slate-700 mx-2">|</span>
          </div>
        ))}
      </div>
    </div>
  )
}
