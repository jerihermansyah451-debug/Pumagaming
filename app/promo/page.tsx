import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PromoHero } from "@/components/promo-hero"
import { ActivePromos } from "@/components/active-promos"
import { PromoRules } from "@/components/promo-rules"

export const metadata = {
  title: "Promo & Event Terbaru - PumaGaming | Diskon Hingga 50%",
  description:
    "Dapatkan promo menarik dan event eksklusif PumaGaming. Diskon hingga 50% untuk top up game favorit Anda. Jangan lewatkan penawaran terbatas!",
  keywords: "promo game, diskon top up, event gaming, bonus diamond, promo PumaGaming",
}

export default function PromoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <PromoHero />
        <ActivePromos />
        <PromoRules />
      </main>
      <Footer />
    </div>
  )
}
