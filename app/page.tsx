import { Header } from "@/components/header"
import { BannerCarousel } from "@/components/banner-carousel"
import { GameGrid } from "@/components/game-grid"
import { AboutSection } from "@/components/about-section"
import { FeaturesSection } from "@/components/features-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 flex justify-center py-8 px-4">
      <div className="w-full max-w-[1400px] bg-background/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-purple-500/10 overflow-hidden border border-border/30">
        <Header />
        <main className="px-4 sm:px-6 lg:px-8 py-8 space-y-12">
          <BannerCarousel />
          <AboutSection />
          <FeaturesSection />
          <GameGrid />
        </main>
      </div>
    </div>
  )
}
