'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const candleData = [
  { open: 42000, high: 43500, low: 41200, close: 43200, volume: 80 },
  { open: 43200, high: 44100, low: 42800, close: 41500, volume: 65 },
  { open: 41500, high: 42300, low: 40900, close: 42100, volume: 90 },
  { open: 42100, high: 45000, low: 41800, close: 44700, volume: 120 },
  { open: 44700, high: 46200, low: 44200, close: 45800, volume: 100 },
  { open: 45800, high: 46500, low: 45000, close: 45200, volume: 70 },
  { open: 45200, high: 47000, low: 44900, close: 46800, volume: 110 },
  { open: 46800, high: 48500, low: 46200, close: 48000, volume: 130 },
  { open: 48000, high: 49200, low: 47500, close: 47800, volume: 85 },
  { open: 47800, high: 49800, low: 47200, close: 49500, volume: 140 },
  { open: 49500, high: 51000, low: 49000, close: 50800, volume: 160 },
  { open: 50800, high: 52000, low: 50200, close: 51500, volume: 95 },
]

const minPrice = 40900
const maxPrice = 52000
const priceRange = maxPrice - minPrice

function normalize(price: number, height: number) {
  return height - ((price - minPrice) / priceRange) * height
}

export function Chart3D() {
  const svgRef = useRef<SVGSVGElement>(null)

  const W = 560
  const H = 280
  const candleWidth = 32
  const gap = 14

  const closePrices = candleData.map((d) => d.close)
  const linePoints = closePrices.map((price, i) => {
    const x = i * (candleWidth + gap) + candleWidth / 2 + 20
    const y = normalize(price, H - 40) + 20
    return `${x},${y}`
  })
  const linePath = `M ${linePoints.join(' L ')}`

  const areaPath =
    `M ${linePoints[0]} L ${linePoints.join(' L ')} ` +
    `L ${linePoints[linePoints.length - 1].split(',')[0]},${H - 20} L 20,${H - 20} Z`

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, rotateX: 15, rotateY: -10, scale: 0.85 }}
        animate={{ opacity: 1, rotateX: 5, rotateY: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
        className="animate-float"
      >
        <div className="relative rounded-2xl border-glow overflow-hidden glass p-4 shadow-2xl shadow-emerald-500/10">
          <div className="flex items-center justify-between mb-3 px-2">
            <div>
              <span className="text-xs text-slate-500 font-mono">BTC/USDT</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white font-mono">$51,240</span>
                <span className="text-sm text-emerald-400 font-mono">+4.82%</span>
              </div>
            </div>
            <div className="flex gap-1">
              {['1H', '4H', '1D', '1W'].map((t, i) => (
                <button
                  key={t}
                  className={`text-xs px-2 py-1 rounded font-mono transition-colors ${
                    i === 2
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: 220 }}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6ee7b7" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {[0, 0.25, 0.5, 0.75, 1].map((t, i) => (
              <g key={i}>
                <line
                  x1="0" y1={20 + t * (H - 40)}
                  x2={W} y2={20 + t * (H - 40)}
                  stroke="rgba(255,255,255,0.04)" strokeWidth="1"
                />
                <text
                  x="0" y={20 + t * (H - 40) - 4}
                  fill="rgba(255,255,255,0.25)" fontSize="9" fontFamily="monospace"
                >
                  ${Math.round(maxPrice - t * priceRange).toLocaleString()}
                </text>
              </g>
            ))}

            <path d={areaPath} fill="url(#areaGrad)" />

            <path
              d={linePath}
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              filter="url(#glow)"
              className="chart-line"
            />

            {candleData.map((candle, i) => {
              const x = i * (candleWidth + gap) + 20
              const isUp = candle.close >= candle.open
              const color = isUp ? '#10b981' : '#ef4444'
              const bodyTop = normalize(Math.max(candle.open, candle.close), H - 40) + 20
              const bodyBottom = normalize(Math.min(candle.open, candle.close), H - 40) + 20
              const bodyH = Math.max(bodyBottom - bodyTop, 2)
              const wickTop = normalize(candle.high, H - 40) + 20
              const wickBottom = normalize(candle.low, H - 40) + 20

              return (
                <g key={i}>
                  <line
                    x1={x + candleWidth / 2} y1={wickTop}
                    x2={x + candleWidth / 2} y2={wickBottom}
                    stroke={color} strokeWidth="1.5" opacity="0.7"
                  />
                  <rect
                    x={x + 4} y={bodyTop}
                    width={candleWidth - 8} height={bodyH}
                    fill={color} rx="2"
                    opacity="0.85"
                    className="candle-enter"
                  />
                </g>
              )
            })}

            <circle
              cx={linePoints[linePoints.length - 1].split(',')[0]}
              cy={linePoints[linePoints.length - 1].split(',')[1]}
              r="5" fill="#10b981" filter="url(#glow)"
            />
            <circle
              cx={linePoints[linePoints.length - 1].split(',')[0]}
              cy={linePoints[linePoints.length - 1].split(',')[1]}
              r="9" fill="#10b981" opacity="0.2"
            />
          </svg>

          <div className="flex gap-4 mt-3 px-2">
            {[
              { label: 'Vol 24H', value: '$2.4B' },
              { label: 'High', value: '$52,100' },
              { label: 'Low', value: '$48,800' },
              { label: 'Open', value: '$49,120' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="text-xs text-slate-500 font-mono">{item.label}</span>
                <span className="text-xs font-semibold text-slate-300 font-mono">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="absolute -inset-8 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  )
}
