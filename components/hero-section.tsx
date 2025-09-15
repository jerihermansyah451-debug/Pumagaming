import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Shield, Clock, Star } from "lucide-react"

export function HeroSection() {
  const features = [
    { icon: Zap, text: "Proses Instan" },
    { icon: Shield, text: "100% Aman" },
    { icon: Clock, text: "24/7 Support" },
    { icon: Star, text: "Terpercaya" },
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
        <div
          className="absolute top-1/2 left-1/2 w-24 h-24 bg-primary rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-8">
          {/* Badge */}
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 px-4 py-2">
            Platform Top Up Game #1 di Indonesia
          </Badge>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              Top Up Game Online
              <span className="text-primary block">Aman & Cepat</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Nikmati pengalaman top up terbaik untuk Mobile Legends, Free Fire, Valorant, PUBG, dan game favorit
              lainnya. Proses instan, harga terjangkau, dan keamanan terjamin.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="https://heylink.me/PUMAGAMING++/">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 animate-glow px-8 py-3"
              >
                <Zap className="w-5 h-5 mr-2" />
                Top Up Sekarang
              </Button>
            </Link>
            <Link href="https://heylink.me/PUMAGAMING++/">
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 bg-transparent"
              >
                Lihat Semua Game
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mt-12">
            {features.map((feature, index) => (
              <Card key={index} className="p-4 bg-card/50 border-border hover-lift">
                <div className="flex flex-col items-center space-y-2">
                  <feature.icon className="w-6 h-6 text-primary" />
                  <span className="text-sm font-medium text-foreground">{feature.text}</span>
                </div>
              </Card>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">500K+</div>
              <div className="text-muted-foreground">Transaksi Berhasil</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-muted-foreground">Game Tersedia</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="text-muted-foreground">Customer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
