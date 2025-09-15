import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, HelpCircle, MessageCircle, Phone } from "lucide-react"

export function FaqHero() {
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
            Pusat Bantuan PumaGaming
          </Badge>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              FAQ & Support
              <span className="text-primary block">Center</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Temukan jawaban cepat untuk pertanyaan Anda atau hubungi tim support kami yang siap membantu 24/7
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Cari pertanyaan atau topik bantuan..."
                className="pl-12 pr-4 py-3 text-lg bg-card border-border"
              />
              <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary text-primary-foreground hover:bg-primary/90">
                Cari
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="text-center p-4 bg-card/50 rounded-lg border border-border">
              <HelpCircle className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-lg font-bold text-primary">100+</div>
              <div className="text-muted-foreground text-sm">FAQ Tersedia</div>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-lg border border-border">
              <MessageCircle className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-lg font-bold text-primary">&lt; 5 menit</div>
              <div className="text-muted-foreground text-sm">Respon Live Chat</div>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-lg border border-border">
              <Phone className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-lg font-bold text-primary">24/7</div>
              <div className="text-muted-foreground text-sm">Customer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
