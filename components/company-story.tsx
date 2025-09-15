import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, Heart, Lightbulb, Globe } from "lucide-react"

export function CompanyStory() {
  const milestones = [
    {
      year: "2019",
      title: "Awal Perjalanan",
      description: "PumaGaming didirikan dengan visi menjadi platform top up game terpercaya di Indonesia",
    },
    {
      year: "2020",
      title: "Ekspansi Game",
      description: "Menambah dukungan untuk 20+ game populer dan mencapai 50K transaksi pertama",
    },
    {
      year: "2021",
      title: "Inovasi Pembayaran",
      description: "Mengintegrasikan berbagai metode pembayaran digital untuk kemudahan customer",
    },
    {
      year: "2022",
      title: "Sertifikasi Keamanan",
      description: "Mendapat sertifikasi keamanan internasional dan melayani 250K+ gamer",
    },
    {
      year: "2023",
      title: "Platform Mobile",
      description: "Meluncurkan aplikasi mobile dan mencapai 1M+ transaksi berhasil",
    },
    {
      year: "2024",
      title: "Market Leader",
      description: "Menjadi platform top up game #1 di Indonesia dengan 500K+ member aktif",
    },
  ]

  const values = [
    {
      icon: Target,
      title: "Misi Kami",
      description:
        "Menyediakan platform top up game yang aman, cepat, dan terpercaya untuk semua gamer Indonesia, dengan harga terbaik dan layanan customer service yang responsif 24/7.",
    },
    {
      icon: Heart,
      title: "Visi Kami",
      description:
        "Menjadi platform top up game online terdepan di Asia Tenggara yang dipercaya jutaan gamer, dengan terus berinovasi dalam teknologi dan layanan.",
    },
    {
      icon: Lightbulb,
      title: "Nilai Kami",
      description:
        "Integritas, inovasi, dan kepuasan customer adalah fondasi utama kami. Kami berkomitmen untuk selalu transparan, aman, dan memberikan pengalaman terbaik.",
    },
    {
      icon: Globe,
      title: "Komitmen Kami",
      description:
        "Mendukung ekosistem gaming Indonesia dengan menyediakan akses mudah dan aman untuk semua kebutuhan gaming, dari casual hingga professional esports.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Company Values */}
        <div className="mb-20">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Tentang PumaGaming</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Mengenal lebih dekat visi, misi, dan nilai-nilai yang menjadi fondasi PumaGaming
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="group hover-lift bg-card border-border">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <value.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Perjalanan Kami</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Melihat kembali pencapaian dan milestone penting dalam perjalanan PumaGaming
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:transform md:-translate-x-0.5"></div>

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full md:transform md:-translate-x-1.5 z-10"></div>

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                    <Card className="bg-card border-border hover-lift">
                      <CardContent className="p-6">
                        <div className="space-y-3">
                          <div className="flex items-center space-x-3">
                            <Badge className="bg-primary text-primary-foreground">{milestone.year}</Badge>
                            <h3 className="text-lg font-semibold text-foreground">{milestone.title}</h3>
                          </div>
                          <p className="text-muted-foreground text-sm">{milestone.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
