import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Gift, Clock, Percent, Star } from "lucide-react"

export function ActivePromos() {
  const promos = [
    {
      id: "mega-weekend-sale",
      title: "Mega Weekend Sale 50%",
      description: "Diskon fantastis hingga 50% untuk semua game setiap weekend. Berlaku untuk semua denominasi!",
      image: "/mega-weekend-sale-banner.jpg",
      discount: "50%",
      validUntil: "Minggu, 31 Des 2024",
      isHot: true,
      isFeatured: true,
      category: "Weekend Special",
      games: ["Mobile Legends", "Free Fire", "PUBG", "Valorant"],
    },
    {
      id: "new-member-bonus",
      title: "Welcome Bonus 25%",
      description: "Selamat datang member baru! Dapatkan bonus 25% untuk transaksi pertama tanpa minimum pembelian.",
      image: "/welcome-bonus-new-member.jpg",
      discount: "25%",
      validUntil: "Berlaku selamanya",
      isHot: false,
      isFeatured: true,
      category: "New Member",
      games: ["Semua Game"],
    },
    {
      id: "bulk-purchase-discount",
      title: "Beli Banyak Hemat Banyak",
      description:
        "Semakin besar nominal yang dibeli, semakin besar diskonnya. Hemat hingga 30% untuk pembelian besar!",
      image: "/bulk-purchase-promo.jpg",
      discount: "Up to 30%",
      validUntil: "31 Des 2024",
      isHot: true,
      isFeatured: false,
      category: "Bulk Purchase",
      games: ["Mobile Legends", "Free Fire", "Genshin Impact"],
    },
    {
      id: "flash-sale-daily",
      title: "Flash Sale Harian",
      description:
        "Kejutan setiap hari! Flash sale dengan diskon hingga 40% untuk game pilihan. Buruan sebelum kehabisan!",
      image: "/daily-flash-sale-gaming.jpg",
      discount: "40%",
      validUntil: "Setiap hari pukul 12:00-14:00",
      isHot: true,
      isFeatured: false,
      category: "Flash Sale",
      games: ["Game Pilihan Harian"],
    },
    {
      id: "loyalty-program",
      title: "Program Loyalitas VIP",
      description:
        "Kumpulkan poin setiap transaksi dan tukar dengan diskon eksklusif. Semakin sering top up, semakin untung!",
      image: "/vip-loyalty-program.jpg",
      discount: "Poin Reward",
      validUntil: "Program berkelanjutan",
      isHot: false,
      isFeatured: false,
      category: "Loyalty",
      games: ["Semua Game"],
    },
    {
      id: "mobile-legends-special",
      title: "Mobile Legends Mania",
      description:
        "Khusus untuk ML lovers! Dapatkan bonus diamond ekstra dan skin gratis untuk setiap pembelian tertentu.",
      image: "/mobile-legends-special-promo.jpg",
      discount: "Bonus Diamond",
      validUntil: "15 Jan 2025",
      isHot: true,
      isFeatured: false,
      category: "Game Special",
      games: ["Mobile Legends"],
    },
  ]

  const featuredPromos = promos.filter((promo) => promo.isFeatured)
  const regularPromos = promos.filter((promo) => !promo.isFeatured)

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Featured Promos */}
        <div className="mb-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Promo Unggulan</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Penawaran terbaik yang tidak boleh Anda lewatkan</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPromos.map((promo) => (
              <Card key={promo.id} className="group hover-lift bg-card border-border overflow-hidden">
                <div className="relative">
                  <img
                    src={promo.image || "/placeholder.svg"}
                    alt={promo.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge variant="secondary" className="bg-background/80 text-foreground">
                      {promo.category}
                    </Badge>
                    {promo.isHot && (
                      <Badge className="bg-destructive text-destructive-foreground animate-pulse">🔥 HOT</Badge>
                    )}
                    <Badge className="bg-primary text-primary-foreground">
                      <Percent className="w-3 h-3 mr-1" />
                      {promo.discount}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Star className="w-6 h-6 text-primary fill-current" />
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

                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>Berlaku hingga: {promo.validUntil}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {promo.games.map((game) => (
                          <Badge key={game} variant="outline" className="text-xs">
                            {game}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Link href={`/promo/${promo.id}`}>
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        <Gift className="w-4 h-4 mr-2" />
                        Klaim Promo Sekarang
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Regular Promos */}
        <div>
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Promo Lainnya</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Masih banyak penawaran menarik lainnya untuk Anda</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPromos.map((promo) => (
              <Card key={promo.id} className="group hover-lift bg-card border-border overflow-hidden">
                <div className="relative">
                  <img
                    src={promo.image || "/placeholder.svg"}
                    alt={promo.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge variant="secondary" className="bg-background/80 text-foreground text-xs">
                      {promo.category}
                    </Badge>
                    {promo.isHot && (
                      <Badge className="bg-destructive text-destructive-foreground animate-pulse text-xs">🔥 HOT</Badge>
                    )}
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-primary text-primary-foreground text-xs">
                      <Percent className="w-3 h-3 mr-1" />
                      {promo.discount}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {promo.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-2">{promo.description}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{promo.validUntil}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {promo.games.slice(0, 2).map((game) => (
                          <Badge key={game} variant="outline" className="text-xs">
                            {game}
                          </Badge>
                        ))}
                        {promo.games.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{promo.games.length - 2} lainnya
                          </Badge>
                        )}
                      </div>
                    </div>

                    <Link href={`/promo/${promo.id}`}>
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm">
                        <Gift className="w-4 h-4 mr-2" />
                        Klaim Promo
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
