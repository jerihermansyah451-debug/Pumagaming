import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about-hero"
import { CompanyStory } from "@/components/company-story"
import { SecurityFeatures } from "@/components/security-features"
import { TeamSection } from "@/components/team-section"

export const metadata = {
  title: "Tentang Kami - PumaGaming | Platform Top Up Game Terpercaya",
  description:
    "Pelajari lebih lanjut tentang PumaGaming, platform top up game online terpercaya di Indonesia. Keamanan transaksi, layanan terbaik, dan komitmen kepada gamer.",
  keywords: "tentang PumaGaming, platform top up terpercaya, keamanan transaksi, layanan gaming",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <AboutHero />
        <CompanyStory />
        <SecurityFeatures />
        <TeamSection />
      </main>
      <Footer />
    </div>
  )
}
