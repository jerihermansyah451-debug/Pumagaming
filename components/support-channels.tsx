import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Mail, Phone, Clock, Users, Headphones } from "lucide-react"

export function SupportChannels() {
  const supportChannels = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat langsung dengan customer service kami untuk bantuan cepat",
      availability: "24/7 Online",
      responseTime: "< 5 menit",
      status: "online",
      action: "Mulai Chat",
      color: "bg-green-500/10 text-green-500",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Kirim pertanyaan detail melalui email untuk bantuan komprehensif",
      availability: "support@pumagaming.com",
      responseTime: "< 2 jam",
      status: "active",
      action: "Kirim Email",
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      icon: Phone,
      title: "Telepon",
      description: "Hubungi hotline kami untuk bantuan langsung via telepon",
      availability: "+62 812-3456-7890",
      responseTime: "Langsung",
      status: "active",
      action: "Telepon Sekarang",
      color: "bg-purple-500/10 text-purple-500",
    },
  ]

  const supportStats = [
    { icon: Users, value: "50K+", label: "Customer Terlayani" },
    { icon: Clock, value: "< 5 min", label: "Rata-rata Respon" },
    { icon: Headphones, value: "24/7", label: "Jam Operasional" },
    { icon: MessageCircle, value: "98%", label: "Tingkat Kepuasan" },
  ]

  return (
    <section className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Hubungi Kami</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tim customer service profesional kami siap membantu Anda dengan berbagai cara
          </p>
        </div>

        {/* Support Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {supportChannels.map((channel, index) => (
            <Card key={index} className="group hover-lift bg-card border-border">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${channel.color}`}>
                      <channel.icon className="w-6 h-6" />
                    </div>
                    <Badge
                      className={
                        channel.status === "online"
                          ? "bg-green-500/10 text-green-500 border-green-500/20"
                          : "bg-blue-500/10 text-blue-500 border-blue-500/20"
                      }
                    >
                      {channel.status === "online" ? "🟢 Online" : "✅ Aktif"}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{channel.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{channel.description}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Ketersediaan:</span>
                      <span className="font-medium text-foreground">{channel.availability}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Respon:</span>
                      <span className="font-medium text-primary">{channel.responseTime}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    {channel.action}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Support Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {supportStats.map((stat, index) => (
            <Card key={index} className="bg-card border-border text-center hover-lift">
              <CardContent className="p-6">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Support Hours */}
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 max-w-4xl mx-auto">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Jam Operasional Customer Service</h3>
              <p className="text-muted-foreground">
                Tim customer service kami berkomitmen memberikan layanan terbaik setiap saat
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Live Chat & Email</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Senin - Minggu</span>
                    <span className="font-medium text-foreground">24 Jam</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hari Libur</span>
                    <span className="font-medium text-foreground">24 Jam</span>
                  </div>
                  <Badge className="bg-green-500/10 text-green-500 border-green-500/20">🟢 Selalu Online</Badge>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Telepon</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Senin - Jumat</span>
                    <span className="font-medium text-foreground">08:00 - 22:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sabtu - Minggu</span>
                    <span className="font-medium text-foreground">09:00 - 21:00</span>
                  </div>
                  <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">📞 Jam Terbatas</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
