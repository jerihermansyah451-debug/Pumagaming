import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Star } from "lucide-react"

export function PopularGames() {
  const popularGames = [
    {
      id: "mobile-legends",
      name: "Mobile Legends",
      image: "/generic-moba-logo.png",
      rating: 4.9,
      minPrice: "Rp 15.000",
      trending: true,
    },
    {
      id: "free-fire",
      name: "Free Fire",
      image: "/generic-battle-royale-logo.png",
      rating: 4.8,
      minPrice: "Rp 10.000",
      trending: true,
    },
    {
      id: "genshin-impact",
      name: "Genshin Impact",
      image: "/genshin-impact-logo.jpg",
      rating: 4.7,
      minPrice: "Rp 16.000",
      trending: true,
    },
    {
      id: "pubg",
      name: "PUBG Mobile",
      image: "/pubg-mobile-logo.png",
      rating: 4.6,
      minPrice: "Rp 12.000",
      trending: false,
    },
  ]

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <span>Game Populer</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {popularGames.map((game) => (
            <div
              key={game.id}
              className="flex items-center space-x-3 p-3 rounded-lg bg-background border border-border"
            >
              <img src={game.image || "/placeholder.svg"} alt={game.name} className="w-12 h-12 rounded-lg" />
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h4 className="font-medium text-foreground text-sm">{game.name}</h4>
                  {game.trending && (
                    <Badge className="bg-primary text-primary-foreground text-xs">
                      <TrendingUp className="w-2 h-2 mr-1" />
                      Hot
                    </Badge>
                  )}
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-primary fill-current" />
                    <span className="text-xs text-muted-foreground">{game.rating}</span>
                  </div>
                  <span className="text-xs font-medium text-primary">{game.minPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Keunggulan PumaGaming</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-muted-foreground">Proses instan 1-5 menit</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-muted-foreground">Keamanan data terjamin</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-muted-foreground">Customer support 24/7</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-muted-foreground">Harga termurah dijamin</span>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="p-6 text-center">
          <h3 className="font-semibold text-foreground mb-2">Butuh Bantuan?</h3>
          <p className="text-sm text-muted-foreground mb-4">Tim customer service kami siap membantu Anda 24/7</p>
          <Link href="/faq">
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Hubungi Support
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
