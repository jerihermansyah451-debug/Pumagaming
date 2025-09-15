import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Users, TrendingUp, Clock } from "lucide-react"

export function GameListSection() {
  const allGames = [
    {
      id: "mobile-legends",
      name: "Mobile Legends: Bang Bang",
      description: "Diamond ML termurah dan tercepat dengan berbagai denominasi",
      image: "/generic-moba-logo.png",
      category: "MOBA",
      rating: 4.9,
      players: "100M+",
      trending: true,
      minPrice: "Rp 15.000",
      maxPrice: "Rp 1.500.000",
      processingTime: "1-5 menit",
      popular: true,
    },
    {
      id: "free-fire",
      name: "Free Fire",
      description: "Diamond FF dengan bonus eksklusif dan promo menarik",
      image: "/generic-battle-royale-logo.png",
      category: "Battle Royale",
      rating: 4.8,
      players: "80M+",
      trending: true,
      minPrice: "Rp 10.000",
      maxPrice: "Rp 2.000.000",
      processingTime: "1-3 menit",
      popular: true,
    },
    {
      id: "valorant",
      name: "Valorant",
      description: "VP Valorant untuk skin terbaru dan battle pass",
      image: "/valorant-logo.png",
      category: "FPS",
      rating: 4.7,
      players: "50M+",
      trending: false,
      minPrice: "Rp 25.000",
      maxPrice: "Rp 1.000.000",
      processingTime: "5-10 menit",
      popular: false,
    },
    {
      id: "pubg",
      name: "PUBG Mobile",
      description: "UC PUBG untuk battle pass, skin, dan item premium",
      image: "/pubg-mobile-logo.png",
      category: "Battle Royale",
      rating: 4.6,
      players: "70M+",
      trending: false,
      minPrice: "Rp 12.000",
      maxPrice: "Rp 1.200.000",
      processingTime: "1-5 menit",
      popular: true,
    },
    {
      id: "hok",
      name: "Honor of Kings",
      description: "Token HOK untuk hero baru dan skin eksklusif",
      image: "/honor-of-kings-game-logo.jpg",
      category: "MOBA",
      rating: 4.5,
      players: "30M+",
      trending: true,
      minPrice: "Rp 20.000",
      maxPrice: "Rp 800.000",
      processingTime: "3-8 menit",
      popular: false,
    },
    {
      id: "dota2",
      name: "Dota 2",
      description: "Steam Wallet untuk item Dota 2 dan battle pass",
      image: "/dota-2-game-logo.jpg",
      category: "MOBA",
      rating: 4.8,
      players: "40M+",
      trending: false,
      minPrice: "Rp 30.000",
      maxPrice: "Rp 1.500.000",
      processingTime: "5-15 menit",
      popular: false,
    },
    // Additional games to show variety
    {
      id: "genshin-impact",
      name: "Genshin Impact",
      description: "Genesis Crystal untuk wishes dan resin",
      image: "/genshin-impact-logo.jpg",
      category: "RPG",
      rating: 4.7,
      players: "60M+",
      trending: true,
      minPrice: "Rp 16.000",
      maxPrice: "Rp 1.600.000",
      processingTime: "1-5 menit",
      popular: true,
    },
    {
      id: "call-of-duty",
      name: "Call of Duty Mobile",
      description: "CP COD Mobile untuk battle pass dan crates",
      image: "/cod-mobile-logo.jpg",
      category: "FPS",
      rating: 4.5,
      players: "45M+",
      trending: false,
      minPrice: "Rp 15.000",
      maxPrice: "Rp 1.000.000",
      processingTime: "2-7 menit",
      popular: true,
    },
  ]

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allGames.map((game) => (
            <Card key={game.id} className="group hover-lift bg-card border-border overflow-hidden">
              <div className="relative">
                <img
                  src={game.image || "/placeholder.svg"}
                  alt={game.name}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  <Badge variant="secondary" className="bg-background/80 text-foreground text-xs">
                    {game.category}
                  </Badge>
                  {game.trending && (
                    <Badge className="bg-primary text-primary-foreground text-xs">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </Badge>
                  )}
                  {game.popular && (
                    <Badge className="bg-destructive text-destructive-foreground text-xs">🔥 Popular</Badge>
                  )}
                </div>
                <div className="absolute top-3 right-3">
                  <div className="flex items-center space-x-1 bg-background/80 rounded-full px-2 py-1">
                    <Star className="w-3 h-3 text-primary fill-current" />
                    <span className="text-xs font-medium">{game.rating}</span>
                  </div>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                      {game.name}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{game.description}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Users className="w-3 h-3" />
                        <span>{game.players}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{game.processingTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <span className="text-muted-foreground">Mulai </span>
                        <span className="font-semibold text-primary">{game.minPrice}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">s/d {game.maxPrice}</div>
                    </div>
                  </div>

                  <Link href={`/topup/${game.id}`}>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm">
                      Top Up Sekarang
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            Muat Lebih Banyak Game
          </Button>
        </div>
      </div>
    </section>
  )
}
