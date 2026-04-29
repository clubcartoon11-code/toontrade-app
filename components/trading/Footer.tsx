import { TrendingUp, Globe, MessageCircle, ExternalLink, Share2 } from 'lucide-react'

const links = {
  Product: ['Markets', 'Features', 'Pricing', 'API', 'Mobile App'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
  Support: ['Help Center', 'Status', 'Community', 'Contact Us', 'Security'],
  Legal: ['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Licenses'],
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/20 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl text-white">
                Toon<span className="text-emerald-400">Trade</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              Professional trading platform for serious traders. Fast. Secure. Reliable.
            </p>
            <div className="flex gap-3">
              {[MessageCircle, Share2, ExternalLink, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 glass rounded-lg flex items-center justify-center text-slate-500 hover:text-white border border-white/5 hover:border-white/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600 font-mono">
            © 2025 ToonTrade Technologies Ltd. All rights reserved.
          </p>
          <p className="text-xs text-slate-600 text-center">
            Trading involves risk. Past performance does not guarantee future results.
            This platform is for informational purposes only.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Terms</a>
            <a href="#" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
