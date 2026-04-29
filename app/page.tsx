import { Navbar } from '@/components/trading/Navbar'
import { HeroSection } from '@/components/trading/HeroSection'
import { MarketTicker } from '@/components/trading/MarketTicker'
import { MarketDashboard } from '@/components/trading/MarketDashboard'
import { FeaturesSection } from '@/components/trading/FeaturesSection'
import { ShowcaseSection } from '@/components/trading/ShowcaseSection'
import { CTASection } from '@/components/trading/CTASection'
import { Footer } from '@/components/trading/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <MarketTicker />
      <MarketDashboard />
      <FeaturesSection />
      <ShowcaseSection />
      <CTASection />
      <Footer />
    </main>
  )
}
