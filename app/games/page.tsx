import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GameListSection } from "@/components/game-list-section"
import { GameFilters } from "@/components/game-filters"

export const metadata = {
  title: "Daftar Game - PumaGaming | Top Up Semua Game Favorit",
  description:
    "Lihat daftar lengkap game yang tersedia di PumaGaming. Top up Mobile Legends, Free Fire, Valorant, PUBG, dan game populer lainnya dengan harga terbaik.",
  keywords: "daftar game, top up game, Mobile Legends, Free Fire, Valorant, PUBG, game online",
}

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <div className="bg-gradient-to-br from-background via-background to-card py-12">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Daftar Game</h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Pilih dari berbagai game populer dan nikmati pengalaman top up terbaik dengan harga kompetitif
              </p>
            </div>
          </div>
        </div>
        <GameFilters />
        <GameListSection />
      </main>
      <Footer />
    </div>
  )
}
