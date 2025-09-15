import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { FeaturedGames } from "@/components/featured-games"
import { WhyChooseUs } from "@/components/why-choose-us"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PromoSection } from "@/components/promo-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <HeroSection />
        <FeaturedGames />
        <WhyChooseUs />
        <PromoSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  )
}
