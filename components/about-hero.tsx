import { Badge } from "@/components/ui/badge"
import { Shield, Users, Award, Zap } from "lucide-react"

export function AboutHero() {
  const stats = [
    { icon: Users, value: "500K+", label: "Gamer Terpuaskan" },
    { icon: Zap, value: "1M+", label: "Transaksi Berhasil" },
    { icon: Award, value: "5", label: "Tahun Pengalaman" },
    { icon: Shield, value: "100%", label: "Keamanan Terjamin" },
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-card py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-primary rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-8">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 px-4 py-2">
            Tentang PumaGaming
          </Badge>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              Platform Top Up Game
              <span className="text-primary block">Terpercaya #1</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Sejak 2019, PumaGaming telah menjadi pilihan utama para gamer Indonesia untuk kebutuhan top up game
              online. Kami berkomitmen memberikan layanan terbaik dengan keamanan dan kecepatan yang tak tertandingi.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-card/50 rounded-lg border border-border hover-lift">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
