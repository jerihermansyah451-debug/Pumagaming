"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Gamepad2, User, CreditCard, Shield, Zap } from "lucide-react"

export function TopUpForm() {
  const [selectedGame, setSelectedGame] = useState("")
  const [playerId, setPlayerId] = useState("")
  const [selectedPackage, setSelectedPackage] = useState("")
  const [selectedPayment, setSelectedPayment] = useState("")

  const games = [
    { id: "mobile-legends", name: "Mobile Legends", icon: "/generic-moba-logo.png" },
    { id: "free-fire", name: "Free Fire", icon: "/generic-battle-royale-logo.png" },
    { id: "valorant", name: "Valorant", icon: "/valorant-logo.png" },
    { id: "pubg", name: "PUBG Mobile", icon: "/pubg-mobile-logo.png" },
    { id: "genshin", name: "Genshin Impact", icon: "/genshin-impact-logo.jpg" },
    { id: "cod", name: "Call of Duty Mobile", icon: "/cod-mobile-logo.jpg" },
  ]

  const packages = {
    "mobile-legends": [
      { id: "ml-86", diamonds: "86 Diamond", price: "Rp 20.000", bonus: "" },
      { id: "ml-172", diamonds: "172 Diamond", price: "Rp 40.000", bonus: "+5 Diamond" },
      { id: "ml-257", diamonds: "257 Diamond", price: "Rp 60.000", bonus: "+8 Diamond" },
      { id: "ml-344", diamonds: "344 Diamond", price: "Rp 80.000", bonus: "+12 Diamond" },
      { id: "ml-429", diamonds: "429 Diamond", price: "Rp 100.000", bonus: "+15 Diamond" },
      { id: "ml-514", diamonds: "514 Diamond", price: "Rp 120.000", bonus: "+20 Diamond" },
    ],
    "free-fire": [
      { id: "ff-70", diamonds: "70 Diamond", price: "Rp 10.000", bonus: "" },
      { id: "ff-140", diamonds: "140 Diamond", price: "Rp 20.000", bonus: "+5 Diamond" },
      { id: "ff-210", diamonds: "210 Diamond", price: "Rp 30.000", bonus: "+10 Diamond" },
      { id: "ff-280", diamonds: "280 Diamond", price: "Rp 40.000", bonus: "+15 Diamond" },
      { id: "ff-355", diamonds: "355 Diamond", price: "Rp 50.000", bonus: "+20 Diamond" },
      { id: "ff-720", diamonds: "720 Diamond", price: "Rp 100.000", bonus: "+50 Diamond" },
    ],
  }

  const paymentMethods = [
    { id: "dana", name: "DANA", fee: "Gratis", icon: "💳" },
    { id: "ovo", name: "OVO", fee: "Gratis", icon: "💳" },
    { id: "gopay", name: "GoPay", fee: "Gratis", icon: "💳" },
    { id: "shopeepay", name: "ShopeePay", fee: "Gratis", icon: "💳" },
    { id: "bank", name: "Bank Transfer", fee: "Gratis", icon: "🏦" },
    { id: "indomaret", name: "Indomaret", fee: "Rp 2.500", icon: "🏪" },
    { id: "alfamart", name: "Alfamart", fee: "Rp 2.500", icon: "🏪" },
  ]

  const currentPackages = selectedGame ? packages[selectedGame as keyof typeof packages] || [] : []
  const selectedPackageData = currentPackages.find((pkg) => pkg.id === selectedPackage)

  return (
    <div className="space-y-6">
      {/* Step 1: Select Game */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Gamepad2 className="w-5 h-5 text-primary" />
            <span>1. Pilih Game</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {games.map((game) => (
              <button
                key={game.id}
                onClick={() => setSelectedGame(game.id)}
                className={`p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                  selectedGame === game.id
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/50"
                }`}
              >
                <img src={game.icon || "/placeholder.svg"} alt={game.name} className="w-12 h-12 mx-auto mb-2" />
                <div className="text-sm font-medium text-foreground">{game.name}</div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step 2: Enter Player ID */}
      {selectedGame && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5 text-primary" />
              <span>2. Masukkan ID Player</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="player-id">ID Player / User ID</Label>
              <Input
                id="player-id"
                placeholder="Masukkan ID Player Anda"
                value={playerId}
                onChange={(e) => setPlayerId(e.target.value)}
                className="bg-background border-border"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Pastikan ID Player yang Anda masukkan sudah benar untuk menghindari kesalahan pengiriman
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Select Package */}
      {selectedGame && playerId && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-primary" />
              <span>3. Pilih Nominal</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedPackage} onValueChange={setSelectedPackage}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentPackages.map((pkg) => (
                  <div key={pkg.id} className="relative">
                    <RadioGroupItem value={pkg.id} id={pkg.id} className="sr-only" />
                    <Label
                      htmlFor={pkg.id}
                      className={`block p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
                        selectedPackage === pkg.id
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card hover:border-primary/50"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-semibold text-foreground">{pkg.diamonds}</div>
                          {pkg.bonus && <Badge className="mt-1 bg-primary text-primary-foreground">{pkg.bonus}</Badge>}
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-primary">{pkg.price}</div>
                        </div>
                      </div>
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Select Payment Method */}
      {selectedPackage && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-primary" />
              <span>4. Pilih Metode Pembayaran</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {paymentMethods.map((method) => (
                  <div key={method.id} className="relative">
                    <RadioGroupItem value={method.id} id={method.id} className="sr-only" />
                    <Label
                      htmlFor={method.id}
                      className={`block p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
                        selectedPayment === method.id
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card hover:border-primary/50"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{method.icon}</span>
                          <span className="font-medium text-foreground">{method.name}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">{method.fee}</div>
                      </div>
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
        </Card>
      )}

      {/* Order Summary & Checkout */}
      {selectedPayment && selectedPackageData && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Ringkasan Pesanan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Game</span>
                <span className="font-medium">{games.find((g) => g.id === selectedGame)?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">ID Player</span>
                <span className="font-medium">{playerId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Nominal</span>
                <span className="font-medium">{selectedPackageData.diamonds}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Metode Pembayaran</span>
                <span className="font-medium">{paymentMethods.find((p) => p.id === selectedPayment)?.name}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total Pembayaran</span>
                <span className="text-primary">{selectedPackageData.price}</span>
              </div>
            </div>

            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 animate-glow">
              <Zap className="w-4 h-4 mr-2" />
              Bayar Sekarang
            </Button>

            <div className="text-center text-xs text-muted-foreground">
              Dengan melanjutkan, Anda menyetujui syarat dan ketentuan PumaGaming
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
