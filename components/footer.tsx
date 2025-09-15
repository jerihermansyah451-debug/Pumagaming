import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Gamepad2, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const paymentMethods = ["Dana", "OVO", "GoPay", "ShopeePay", "Bank Transfer", "Indomaret", "Alfamart"]

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ]

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-primary">PumaGaming</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Platform top up game online terpercaya dengan proses cepat, aman, dan harga terjangkau untuk semua game
              favorit Anda.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Link Cepat</h3>
            <div className="space-y-2">
              {[
                { href: "/games", label: "Daftar Game" },
                { href: "/topup", label: "Top Up" },
                { href: "/promo", label: "Promo & Event" },
                { href: "/about", label: "Tentang Kami" },
                { href: "/faq", label: "FAQ & Support" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Metode Pembayaran</h3>
            <div className="grid grid-cols-2 gap-2">
              {paymentMethods.map((method) => (
                <Card key={method} className="p-2 bg-muted/50 border-border">
                  <span className="text-xs text-muted-foreground">{method}</span>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Kontak Kami</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">support@pumagaming.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">+62 812-3456-7890</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Jakarta, Indonesia</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                Kebijakan Privasi
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors">
                Syarat & Ketentuan
              </Link>
              <Link href="/legal" className="hover:text-primary transition-colors">
                Informasi Legal
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">© 2024 PumaGaming. Semua hak dilindungi.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
