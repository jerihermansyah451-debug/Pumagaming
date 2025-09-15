"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp } from "lucide-react"

export function FaqSection() {
  const [openItems, setOpenItems] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState("all")

  const toggleItem = (id: string) => {
    setOpenItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const categories = [
    { id: "all", label: "Semua", count: 25 },
    { id: "topup", label: "Top Up", count: 8 },
    { id: "payment", label: "Pembayaran", count: 6 },
    { id: "account", label: "Akun", count: 5 },
    { id: "promo", label: "Promo", count: 4 },
    { id: "technical", label: "Teknis", count: 2 },
  ]

  const faqs = [
    {
      id: "topup-1",
      category: "topup",
      question: "Bagaimana cara melakukan top up di PumaGaming?",
      answer:
        "Untuk melakukan top up, ikuti langkah berikut: 1) Pilih game yang ingin di top up, 2) Masukkan ID Player/User ID yang benar, 3) Pilih nominal yang diinginkan, 4) Pilih metode pembayaran, 5) Lakukan pembayaran sesuai instruksi, 6) Item akan otomatis masuk ke akun game Anda dalam 1-5 menit setelah pembayaran berhasil.",
    },
    {
      id: "topup-2",
      category: "topup",
      question: "Berapa lama proses top up selesai?",
      answer:
        "Proses top up biasanya selesai dalam 1-5 menit setelah pembayaran berhasil dikonfirmasi. Untuk beberapa game tertentu, proses bisa memakan waktu hingga 15 menit. Jika lebih dari 30 menit item belum masuk, silakan hubungi customer service kami.",
    },
    {
      id: "topup-3",
      category: "topup",
      question: "Apa yang harus dilakukan jika salah memasukkan ID Player?",
      answer:
        "Jika Anda salah memasukkan ID Player dan transaksi sudah berhasil, sayangnya kami tidak dapat memindahkan item ke ID yang benar. Pastikan selalu memeriksa ID Player dengan teliti sebelum melakukan pembayaran. Kami menyarankan untuk copy-paste ID dari game untuk menghindari kesalahan.",
    },
    {
      id: "payment-1",
      category: "payment",
      question: "Metode pembayaran apa saja yang tersedia?",
      answer:
        "Kami menyediakan berbagai metode pembayaran: E-wallet (DANA, OVO, GoPay, ShopeePay), Bank Transfer (BCA, BNI, BRI, Mandiri), Convenience Store (Indomaret, Alfamart), dan Virtual Account. Semua metode pembayaran aman dan terpercaya.",
    },
    {
      id: "payment-2",
      category: "payment",
      question: "Apakah ada biaya tambahan untuk setiap metode pembayaran?",
      answer:
        "Sebagian besar metode pembayaran tidak dikenakan biaya tambahan (gratis). Namun, untuk pembayaran melalui convenience store seperti Indomaret dan Alfamart dikenakan biaya admin sebesar Rp 2.500. Biaya ini sudah tertera jelas sebelum Anda melakukan pembayaran.",
    },
    {
      id: "payment-3",
      category: "payment",
      question: "Bagaimana jika pembayaran gagal atau terjadi masalah?",
      answer:
        "Jika pembayaran gagal, dana akan otomatis dikembalikan ke rekening/e-wallet Anda dalam 1-3 hari kerja. Jika mengalami masalah pembayaran, segera hubungi customer service dengan menyertakan screenshot bukti pembayaran dan nomor transaksi.",
    },
    {
      id: "account-1",
      category: "account",
      question: "Apakah perlu membuat akun untuk melakukan top up?",
      answer:
        "Tidak, Anda tidak perlu membuat akun untuk melakukan top up. Namun, dengan membuat akun Anda dapat menikmati berbagai keuntungan seperti: riwayat transaksi, program loyalitas, promo eksklusif member, dan notifikasi promo terbaru.",
    },
    {
      id: "account-2",
      category: "account",
      question: "Bagaimana cara melihat riwayat transaksi?",
      answer:
        "Untuk melihat riwayat transaksi, Anda perlu login ke akun PumaGaming Anda, kemudian masuk ke menu 'Riwayat Transaksi'. Di sana Anda dapat melihat semua transaksi yang pernah dilakukan, status transaksi, dan detail pembayaran.",
    },
    {
      id: "promo-1",
      category: "promo",
      question: "Bagaimana cara menggunakan kode promo?",
      answer:
        "Untuk menggunakan kode promo: 1) Pilih game dan nominal yang ingin di top up, 2) Di halaman pembayaran, cari kolom 'Kode Promo' atau 'Voucher', 3) Masukkan kode promo yang valid, 4) Klik 'Terapkan' untuk mendapatkan diskon, 5) Pastikan diskon sudah teraplikasi sebelum melakukan pembayaran.",
    },
    {
      id: "promo-2",
      category: "promo",
      question: "Mengapa kode promo saya tidak bisa digunakan?",
      answer:
        "Kode promo mungkin tidak bisa digunakan karena beberapa alasan: 1) Kode sudah expired/kadaluarsa, 2) Kode hanya berlaku untuk game atau nominal tertentu, 3) Kode sudah mencapai batas penggunaan, 4) Akun Anda sudah menggunakan kode tersebut sebelumnya, 5) Kode salah atau tidak valid.",
    },
    {
      id: "technical-1",
      category: "technical",
      question: "Website tidak bisa diakses atau loading lambat, apa yang harus dilakukan?",
      answer:
        "Jika mengalami masalah akses website: 1) Coba refresh halaman atau clear cache browser, 2) Coba akses menggunakan browser lain atau mode incognito, 3) Periksa koneksi internet Anda, 4) Coba akses dari perangkat lain, 5) Jika masih bermasalah, hubungi customer service kami.",
    },
    {
      id: "technical-2",
      category: "technical",
      question: "Apakah PumaGaming memiliki aplikasi mobile?",
      answer:
        "Ya, PumaGaming memiliki aplikasi mobile yang dapat diunduh di Google Play Store dan App Store. Aplikasi mobile memberikan pengalaman yang lebih cepat dan mudah untuk melakukan top up kapan saja dan di mana saja.",
    },
  ]

  const filteredFaqs = selectedCategory === "all" ? faqs : faqs.filter((faq) => faq.category === selectedCategory)

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Pertanyaan yang Sering Diajukan</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Temukan jawaban untuk pertanyaan umum seputar layanan PumaGaming
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className={
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:bg-primary hover:text-primary-foreground bg-transparent"
              }
            >
              {category.label}
              <Badge variant="secondary" className="ml-2 bg-muted text-muted-foreground">
                {category.count}
              </Badge>
            </Button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFaqs.map((faq) => (
            <Card key={faq.id} className="bg-card border-border">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-foreground pr-4">{faq.question}</h3>
                  {openItems.includes(faq.id) ? (
                    <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                {openItems.includes(faq.id) && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-border pt-4">
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Still Need Help */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Masih Butuh Bantuan?</h3>
              <p className="text-muted-foreground mb-6">
                Jika Anda tidak menemukan jawaban yang dicari, jangan ragu untuk menghubungi tim customer service kami
                yang siap membantu 24/7.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  💬 Live Chat Sekarang
                </Button>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  📧 Kirim Email
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
