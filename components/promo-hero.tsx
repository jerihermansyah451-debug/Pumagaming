import { Badge } from "@/components/ui/badge"
import { Gift, Clock, Percent } from "lucide-react"

export function PromoHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-card py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-10 right-10 w-40 h-40 bg-primary rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-8">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 px-4 py-2">
            🎉 Event Spesial Berlangsung
          </Badge>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              Promo & Event
              <span className="text-primary block">Terbaru</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Jangan lewatkan kesempatan emas untuk mendapatkan diamond, UC, dan item game favorit dengan harga terbaik!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-card/50 rounded-lg border border-border">
              <Percent className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-primary">Hingga 50%</div>
              <div className="text-muted-foreground">Diskon Maksimal</div>
            </div>
            <div className="text-center p-6 bg-card/50 rounded-lg border border-border">
              <Gift className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-primary">20+</div>
              <div className="text-muted-foreground">Promo Aktif</div>
            </div>
            <div className="text-center p-6 bg-card/50 rounded-lg border border-border">
              <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-muted-foreground">Event Berlangsung</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
