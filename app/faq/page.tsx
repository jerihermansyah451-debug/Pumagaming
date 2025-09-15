import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FaqHero } from "@/components/faq-hero"
import { FaqSection } from "@/components/faq-section"
import { SupportChannels } from "@/components/support-channels"
import { ContactForm } from "@/components/contact-form"

export const metadata = {
  title: "FAQ & Support - PumaGaming | Bantuan & Dukungan Customer",
  description:
    "Temukan jawaban untuk pertanyaan umum tentang top up game di PumaGaming. Tim support 24/7 siap membantu Anda dengan live chat, email, dan telepon.",
  keywords: "FAQ PumaGaming, bantuan top up game, customer support, live chat, help center",
}

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <FaqHero />
        <FaqSection />
        <SupportChannels />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
