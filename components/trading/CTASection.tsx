'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { Spotlight } from '@/components/ui/spotlight'

const perks = [
  'No deposit required to start',
  '$50,000 paper trading account',
  'Full platform access for 14 days',
  'No credit card needed',
]

const plans = [
  {
    name: 'Starter',
    price: '0',
    period: 'Forever free',
    features: ['5 markets access', 'Basic charting', '10 orders/day', 'Email support'],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '49',
    period: 'per month',
    features: ['200+ markets', 'Advanced charting', 'Unlimited orders', 'AI signals', 'API access', 'Priority support'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Institutional',
    price: '299',
    period: 'per month',
    features: ['All Pro features', 'Co-location servers', 'FIX API', 'Dedicated manager', 'Custom risk limits', 'White-label'],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export function CTASection() {
  return (
    <>
      <section id="pricing" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Pricing</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Start free. Scale as you grow. No hidden fees, no surprises.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative rounded-2xl p-8 flex flex-col ${
                  plan.highlighted
                    ? 'border-glow bg-gradient-to-b from-emerald-950/40 to-transparent'
                    : 'glass border border-white/5'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <div className="text-sm font-semibold text-slate-400 mb-2">{plan.name}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-sm text-slate-500">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-400">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={`text-center py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                    plan.highlighted
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/30 hover:scale-105'
                      : 'glass border border-white/10 hover:border-white/20 text-white'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/20 via-emerald-950/10 to-transparent" />
        <Spotlight className="-top-40 left-1/2 -translate-x-1/2" fill="#10b981" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Start Today</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6 leading-tight">
              Ready to Trade
              <br />
              <span className="text-gradient-green">Like a Pro?</span>
            </h2>
            <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto">
              Join 3.2 million traders who trust ToonTrade for their daily trading needs.
              Open your account in under 2 minutes.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {perks.map((perk) => (
                <div key={perk} className="flex items-center gap-2 text-sm text-slate-400 glass px-4 py-2 rounded-full border border-white/5">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  {perk}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 text-base"
              >
                Create Free Account
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 glass border border-white/10 hover:border-white/20 text-white font-medium px-8 py-4 rounded-xl transition-all duration-200 text-base"
              >
                Try Demo Account
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
