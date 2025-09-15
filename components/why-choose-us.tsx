import { Card, CardContent } from "@/components/ui/card"
import { Shield, Zap, CreditCard, Headphones, Award, Users } from "lucide-react"

export function WhyChooseUs() {
  const features = [
    {
      icon: Zap,
      title: "Proses Instan",
      description: "Transaksi diproses dalam hitungan detik setelah pembayaran berhasil",
    },
    {
      icon: Shield,
      title: "100% Aman",
      description: "Keamanan data dan transaksi terjamin dengan enkripsi tingkat bank",
    },
    {
      icon: CreditCard,
      title: "Metode Pembayaran Lengkap",
      description: "Dukung berbagai metode pembayaran dari e-wallet hingga bank transfer",
    },
    {
      icon: Headphones,
      title: "Customer Support 24/7",
      description: "Tim support siap membantu Anda kapan saja melalui live chat",
    },
    {
      icon: Award,
      title: "Harga Terbaik",
      description: "Dapatkan harga termurah dengan kualitas service terbaik",
    },
    {
      icon: Users,
      title: "Terpercaya",
      description: "Dipercaya oleh ratusan ribu gamer di seluruh Indonesia",
    },
  ]

  return (
    <section className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Mengapa Pilih PumaGaming?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kami berkomitmen memberikan pengalaman top up terbaik dengan layanan yang dapat diandalkan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group hover-lift bg-card border-border">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
