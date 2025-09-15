import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Gift, Clock, Percent } from "lucide-react"

export function PromoSection() {
  const promos = [
    {
      id: "weekend-sale",
      title: "Weekend Sale 30%",
      description: "Diskon hingga 30% untuk semua game setiap weekend",
      image: "/weekend-sale-gaming-promotion-banner.jpg",
      discount: "30%",
      validUntil: "Minggu, 24 Des 2024",
      isHot: true,
    },
    {
      id: "first-time-bonus",
      title: "Bonus Member Baru",
      description: "Dapatkan bonus 20% untuk transaksi pertama Anda",
      image: "/new-member-bonus-gaming-promotion.jpg",
      discount: "20%",
      validUntil: "Berlaku selamanya",
      isHot: false,
    },
    {
      id: "bulk-discount",
      title: "Beli Banyak Lebih Hemat",
      description: "Semakin banyak beli, semakin besar diskonnya",
      image: "/bulk-purchase-discount-gaming.jpg",
      discount: "Up to 25%",
      validUntil: "31 Des 2024",
      isHot: true,
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Promo & Event Terbaru</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Jangan lewatkan penawaran menarik dan event eksklusif untuk mendapatkan harga terbaik
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {promos.map((promo, index) => (
            <Card
              key={promo.id}
              className={`group hover-lift bg-card border-border overflow-hidden ${index === 0 ? "lg:col-span-2" : ""}`}
            >
              <div className="relative">
                <img
                  src={promo.image || "/placeholder.svg"}
                  alt={promo.title}
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${index === 0 ? "h-64" : "h-48"}`}
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  {promo.isHot && (
                    <Badge className="bg-destructive text-destructive-foreground animate-pulse">🔥 HOT</Badge>
                  )}
                  <Badge className="bg-primary text-primary-foreground">
                    <Percent className="w-3 h-3 mr-1" />
                    {promo.discount}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {promo.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-2">{promo.description}</p>
                  </div>

                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Berlaku hingga: {promo.validUntil}</span>
                  </div>

                  <Link href="https://heylink.me/PUMAGAMING++/">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      <Gift className="w-4 h-4 mr-2" />
                      Klaim Promo
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="https://heylink.me/PUMAGAMING++/">
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Lihat Semua Promo
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
