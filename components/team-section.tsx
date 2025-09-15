import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Code, Shield, Headphones } from "lucide-react"

export function TeamSection() {
  const departments = [
    {
      icon: Code,
      name: "Tim Teknologi",
      description: "Mengembangkan dan memelihara platform dengan teknologi terdepan",
      members: "15+ Developer",
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      icon: Shield,
      name: "Tim Keamanan",
      description: "Memastikan keamanan sistem dan melindungi data customer",
      members: "8+ Security Expert",
      color: "bg-green-500/10 text-green-500",
    },
    {
      icon: Headphones,
      name: "Customer Service",
      description: "Memberikan dukungan terbaik untuk semua customer 24/7",
      members: "20+ CS Agent",
      color: "bg-purple-500/10 text-purple-500",
    },
    {
      icon: Users,
      name: "Tim Operasional",
      description: "Mengelola operasional harian dan partnership dengan game publisher",
      members: "12+ Staff",
      color: "bg-orange-500/10 text-orange-500",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Tim PumaGaming</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Dibalik layanan terbaik PumaGaming, terdapat tim profesional yang berdedikasi tinggi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {departments.map((dept, index) => (
            <Card key={index} className="group hover-lift bg-card border-border">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform ${dept.color}`}
                    >
                      <dept.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{dept.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {dept.members}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm">{dept.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Company Culture */}
        <div className="text-center">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">Budaya Kerja Kami</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Inovasi</h4>
                  <p className="text-sm text-muted-foreground">
                    Selalu mencari cara baru untuk meningkatkan layanan dan pengalaman customer
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🤝</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Kolaborasi</h4>
                  <p className="text-sm text-muted-foreground">
                    Bekerja sama sebagai satu tim untuk mencapai tujuan bersama
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">💎</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Kualitas</h4>
                  <p className="text-sm text-muted-foreground">
                    Berkomitmen memberikan kualitas terbaik dalam setiap aspek layanan
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
