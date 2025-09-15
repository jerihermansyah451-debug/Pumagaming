import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TopUpForm } from "@/components/topup-form"
import { PopularGames } from "@/components/popular-games"

export const metadata = {
  title: "Top Up Game Online - PumaGaming | Proses Cepat & Aman",
  description:
    "Top up game online dengan mudah dan aman. Pilih game, masukkan ID, pilih nominal, dan bayar. Proses instan untuk semua game favorit Anda.",
  keywords: "top up game, top up online, diamond ML, UC PUBG, VP Valorant, top up aman",
}

export default function TopUpPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <div className="bg-gradient-to-br from-background via-background to-card py-12">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Top Up Game Online</h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Pilih game favorit Anda dan nikmati proses top up yang cepat, aman, dan mudah
              </p>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <TopUpForm />
            </div>
            <div>
              <PopularGames />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
