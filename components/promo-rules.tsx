import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle, XCircle, Info } from "lucide-react"

export function PromoRules() {
  const rules = [
    {
      title: "Syarat & Ketentuan Umum",
      icon: Info,
      items: [
        "Promo berlaku untuk semua member terdaftar PumaGaming",
        "Setiap akun hanya dapat menggunakan satu jenis promo per transaksi",
        "Promo tidak dapat digabungkan dengan penawaran lain kecuali disebutkan",
        "PumaGaming berhak mengubah atau membatalkan promo tanpa pemberitahuan sebelumnya",
        "Keputusan PumaGaming bersifat final dan tidak dapat diganggu gugat",
      ],
    },
    {
      title: "Cara Menggunakan Promo",
      icon: CheckCircle,
      items: [
        "Pilih game dan nominal yang ingin di top up",
        "Masukkan kode promo di kolom yang tersedia (jika diperlukan)",
        "Pastikan promo berhasil diterapkan sebelum melakukan pembayaran",
        "Lakukan pembayaran sesuai dengan total yang sudah terdiskon",
        "Item akan dikirim otomatis setelah pembayaran berhasil",
      ],
    },
    {
      title: "Hal yang Perlu Diperhatikan",
      icon: AlertCircle,
      items: [
        "Pastikan ID Player yang dimasukkan sudah benar",
        "Promo memiliki batas waktu dan kuota tertentu",
        "Beberapa promo hanya berlaku untuk game atau nominal tertentu",
        "Refund tidak dapat dilakukan jika kesalahan dari pihak pembeli",
        "Hubungi customer service jika mengalami kendala saat menggunakan promo",
      ],
    },
    {
      title: "Promo yang Tidak Berlaku",
      icon: XCircle,
      items: [
        "Transaksi yang sudah selesai tidak dapat menggunakan promo secara retroaktif",
        "Promo tidak berlaku untuk transaksi yang dibatalkan atau gagal",
        "Member yang melanggar terms of service tidak berhak mendapat promo",
        "Promo tidak dapat diuangkan atau dipindahtangankan",
        "Penggunaan bot atau script otomatis akan membatalkan promo",
      ],
    },
  ]

  return (
    <section className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Syarat & Ketentuan Promo</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Baca dengan teliti syarat dan ketentuan berikut untuk memastikan Anda dapat menikmati promo dengan optimal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rules.map((rule, index) => (
            <Card key={index} className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <rule.icon className="w-5 h-5 text-primary" />
                  <span>{rule.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {rule.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 max-w-2xl mx-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <Info className="w-5 h-5 text-primary" />
                <Badge className="bg-primary text-primary-foreground">Penting</Badge>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Butuh Bantuan?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Jika Anda memiliki pertanyaan tentang promo atau mengalami kendala, jangan ragu untuk menghubungi tim
                customer service kami yang siap membantu 24/7.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <Badge variant="outline" className="text-xs">
                  📧 support@pumagaming.com
                </Badge>
                <Badge variant="outline" className="text-xs">
                  📱 +62 812-3456-7890
                </Badge>
                <Badge variant="outline" className="text-xs">
                  💬 Live Chat 24/7
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
