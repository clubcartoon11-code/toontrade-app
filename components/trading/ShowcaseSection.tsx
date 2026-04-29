'use client'

import { motion } from 'framer-motion'
import { TradingInterface } from './TradingInterface'

const orderBook = [
  { price: '51,380', size: '0.842', total: '43,262', type: 'sell' },
  { price: '51,340', size: '1.204', total: '61,813', type: 'sell' },
  { price: '51,290', size: '0.531', total: '27,235', type: 'sell' },
  { price: '51,260', size: '2.100', total: '107,646', type: 'sell' },
  { price: '51,240', size: '—', total: '—', type: 'mid' },
  { price: '51,220', size: '1.740', total: '89,123', type: 'buy' },
  { price: '51,190', size: '0.920', total: '47,095', type: 'buy' },
  { price: '51,150', size: '3.200', total: '163,680', type: 'buy' },
  { price: '51,100', size: '0.650', total: '33,215', type: 'buy' },
]

export function ShowcaseSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Platform</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            Professional
            <span className="text-gradient-green"> Trading Interface</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Built for speed and precision. Execute trades in milliseconds with a clean, intuitive UI.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl border border-white/5 p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">Order Book</h3>
              <span className="text-xs text-slate-500 font-mono">BTC/USDT</span>
            </div>

            <div className="grid grid-cols-3 text-xs font-mono text-slate-500 mb-3 pb-2 border-b border-white/5">
              <span>Price</span>
              <span className="text-right">Size (BTC)</span>
              <span className="text-right">Total</span>
            </div>

            <div className="space-y-1">
              {orderBook.map((order, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-3 text-xs font-mono relative overflow-hidden rounded ${
                    order.type === 'mid'
                      ? 'py-1.5 my-1'
                      : 'py-0.5'
                  }`}
                >
                  {order.type !== 'mid' && (
                    <div
                      className={`absolute inset-y-0 right-0 opacity-10 ${
                        order.type === 'sell' ? 'bg-red-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.random() * 60 + 20}%` }}
                    />
                  )}
                  <span className={`relative z-10 ${
                    order.type === 'sell' ? 'text-red-400' :
                    order.type === 'buy' ? 'text-emerald-400' :
                    'text-white font-bold text-sm'
                  }`}>
                    {order.price}
                  </span>
                  <span className="relative z-10 text-right text-slate-300">{order.size}</span>
                  <span className="relative z-10 text-right text-slate-500">{order.total}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center"
          >
            <TradingInterface />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="glass rounded-2xl border border-white/5 p-5">
              <h3 className="text-sm font-semibold text-white mb-4">Recent Trades</h3>
              <div className="grid grid-cols-3 text-xs font-mono text-slate-500 mb-2 pb-1 border-b border-white/5">
                <span>Price</span>
                <span className="text-right">Size</span>
                <span className="text-right">Time</span>
              </div>
              <div className="space-y-1">
                {[
                  { price: '51,242', size: '0.124', time: '14:32:01', up: true },
                  { price: '51,238', size: '0.850', time: '14:31:58', up: false },
                  { price: '51,245', size: '0.031', time: '14:31:55', up: true },
                  { price: '51,240', size: '1.200', time: '14:31:52', up: true },
                  { price: '51,235', size: '0.440', time: '14:31:49', up: false },
                  { price: '51,238', size: '0.087', time: '14:31:46', up: true },
                  { price: '51,230', size: '2.100', time: '14:31:43', up: false },
                ].map((trade, i) => (
                  <div key={i} className="grid grid-cols-3 text-xs font-mono py-0.5">
                    <span className={trade.up ? 'text-emerald-400' : 'text-red-400'}>{trade.price}</span>
                    <span className="text-right text-slate-400">{trade.size}</span>
                    <span className="text-right text-slate-600">{trade.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl border border-white/5 p-5">
              <h3 className="text-sm font-semibold text-white mb-4">My Positions</h3>
              <div className="space-y-3">
                {[
                  { symbol: 'BTC', size: '0.42', entry: '48,200', pnl: '+$1,278.4', pct: '+6.3%', up: true },
                  { symbol: 'ETH', size: '2.10', entry: '3,180', pnl: '+$505.8', pct: '+7.6%', up: true },
                  { symbol: 'SOL', size: '15.0', entry: '190.0', pnl: '-$114.75', pct: '-4.0%', up: false },
                ].map((pos, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white font-mono">{pos.symbol}</div>
                      <div className="text-xs text-slate-500 font-mono">{pos.size} @ ${pos.entry}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-mono font-semibold ${pos.up ? 'text-emerald-400' : 'text-red-400'}`}>{pos.pnl}</div>
                      <div className={`text-xs font-mono ${pos.up ? 'text-emerald-500' : 'text-red-500'}`}>{pos.pct}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
