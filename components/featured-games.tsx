import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Users, TrendingUp } from "lucide-react"

export function FeaturedGames() {
  const games = [
    {
      id: "mobile-legends",
      name: "Mobile Legends",
      description: "Diamond ML termurah dan tercepat",
      image: "/generic-moba-logo.png",
      category: "MOBA",
      rating: 4.9,
      players: "100M+",
      trending: true,
      minPrice: "Rp 15.000",
    },
    {
      id: "free-fire",
      name: "Free Fire",
      description: "Diamond FF dengan bonus eksklusif",
      image: "/generic-battle-royale-logo.png",
      category: "Battle Royale",
      rating: 4.8,
      players: "80M+",
      trending: true,
      minPrice: "Rp 10.000",
    },
    {
      id: "valorant",
      name: "Valorant",
      description: "VP Valorant untuk skin terbaru",
      image: "/valorant-logo.png",
      category: "FPS",
      rating: 4.7,
      players: "50M+",
      trending: false,
      minPrice: "Rp 25.000",
    },
    {
      id: "pubg",
      name: "PUBG Mobile",
      description: "UC PUBG untuk battle pass dan skin",
      image: "/pubg-mobile-logo.png",
      category: "Battle Royale",
      rating: 4.6,
      players: "70M+",
      trending: false,
      minPrice: "Rp 12.000",
    },
    {
      id: "hok",
      name: "Honor of Kings",
      description: "Token HOK untuk hero dan skin",
      image: "/honor-of-kings-game-logo.jpg",
      category: "MOBA",
      rating: 4.5,
      players: "30M+",
      trending: true,
      minPrice: "Rp 20.000",
    },
    {
      id: "dota2",
      name: "Dota 2",
      description: "Steam Wallet untuk item Dota 2",
      image: "/dota-2-game-logo.jpg",
      category: "MOBA",
      rating: 4.8,
      players: "40M+",
      trending: false,
      minPrice: "Rp 30.000",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Game Populer</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pilih dari berbagai game populer dengan harga terbaik dan proses yang cepat
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <Card key={game.id} className="group hover-lift bg-card border-border overflow-hidden">
              <div className="relative">
                <img
                  src={game.image || "/placeholder.svg"}
                  alt={game.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge variant="secondary" className="bg-background/80 text-foreground">
                    {game.category}
                  </Badge>
                  {game.trending && (
                    <Badge className="bg-primary text-primary-foreground">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </Badge>
                  )}
                </div>
                <div className="absolute top-3 right-3">
                  <div className="flex items-center space-x-1 bg-background/80 rounded-full px-2 py-1">
                    <Star className="w-3 h-3 text-primary fill-current" />
                    <span className="text-xs font-medium">{game.rating}</span>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {game.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">{game.description}</p>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{game.players}</span>
                    </div>
                    <div className="font-semibold text-primary">Mulai {game.minPrice}</div>
                  </div>

                  <Link href={`/topup/${game.id}`}>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      Top Up Sekarang
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/games">
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Lihat Semua Game
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
