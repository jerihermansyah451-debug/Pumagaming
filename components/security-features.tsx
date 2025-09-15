import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Lock, Eye, CheckCircle, AlertTriangle, Users } from "lucide-react"

export function SecurityFeatures() {
  const securityFeatures = [
    {
      icon: Shield,
      title: "Enkripsi SSL 256-bit",
      description: "Semua data transaksi dilindungi dengan enkripsi tingkat bank yang tidak dapat ditembus",
      status: "Aktif",
    },
    {
      icon: Lock,
      title: "Sistem Keamanan Berlapis",
      description: "Multiple layer security dengan firewall canggih dan monitoring 24/7",
      status: "Aktif",
    },
    {
      icon: Eye,
      title: "Monitoring Real-time",
      description: "Sistem monitoring otomatis yang mendeteksi aktivitas mencurigakan secara real-time",
      status: "Aktif",
    },
    {
      icon: CheckCircle,
      title: "Verifikasi Transaksi",
      description: "Setiap transaksi melalui proses verifikasi otomatis untuk memastikan keamanan",
      status: "Aktif",
    },
    {
      icon: AlertTriangle,
      title: "Fraud Detection",
      description: "AI-powered fraud detection system untuk mencegah transaksi yang mencurigakan",
      status: "Aktif",
    },
    {
      icon: Users,
      title: "Data Privacy",
      description: "Komitmen penuh terhadap privasi data customer sesuai standar internasional",
      status: "Aktif",
    },
  ]

  const certifications = [
    { name: "ISO 27001", description: "Information Security Management" },
    { name: "PCI DSS", description: "Payment Card Industry Data Security" },
    { name: "SSL Certificate", description: "Secure Socket Layer Protection" },
    { name: "Bank Indonesia", description: "Registered Payment Gateway" },
  ]

  return (
    <section className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Keamanan Transaksi</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Keamanan adalah prioritas utama kami. Setiap transaksi dilindungi dengan teknologi keamanan terdepan
          </p>
        </div>

        {/* Security Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {securityFeatures.map((feature, index) => (
            <Card key={index} className="group hover-lift bg-card border-border">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <Badge className="bg-green-500/10 text-green-500 border-green-500/20">{feature.status}</Badge>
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

        {/* Certifications */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-foreground mb-8">Sertifikasi & Lisensi</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <Card key={index} className="bg-card border-border hover-lift">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{cert.name}</h4>
                  <p className="text-xs text-muted-foreground">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Security Promise */}
        <div className="mt-16">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <Shield className="w-16 h-16 text-primary mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-foreground mb-4">Jaminan Keamanan 100%</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                Kami menjamin keamanan setiap transaksi Anda. Jika terjadi masalah keamanan yang disebabkan oleh sistem
                kami, kami akan mengganti kerugian Anda 100%. Kepercayaan Anda adalah aset terbesar kami.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Badge variant="outline" className="text-sm">
                  🛡️ Garansi Uang Kembali
                </Badge>
                <Badge variant="outline" className="text-sm">
                  🔒 Data Terenkripsi
                </Badge>
                <Badge variant="outline" className="text-sm">
                  ⚡ Monitoring 24/7
                </Badge>
                <Badge variant="outline" className="text-sm">
                  ✅ Sertifikasi Internasional
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
