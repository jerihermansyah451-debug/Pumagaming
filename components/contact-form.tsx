"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Send, User, Mail, MessageSquare } from "lucide-react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    subject: "",
    message: "",
  })

  const categories = [
    { id: "topup", label: "Masalah Top Up", description: "Kendala saat melakukan top up" },
    { id: "payment", label: "Masalah Pembayaran", description: "Kendala pembayaran atau refund" },
    { id: "account", label: "Masalah Akun", description: "Login, registrasi, atau profil" },
    { id: "promo", label: "Pertanyaan Promo", description: "Kode promo atau penawaran khusus" },
    { id: "technical", label: "Masalah Teknis", description: "Website, aplikasi, atau sistem" },
    { id: "other", label: "Lainnya", description: "Pertanyaan atau masalah lainnya" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Kirim Pesan</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Sampaikan pertanyaan, saran, atau keluhan Anda melalui formulir di bawah ini
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    <span>Formulir Kontak</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nama Lengkap *</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <Input
                            id="name"
                            placeholder="Masukkan nama lengkap"
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            className="pl-10 bg-background border-border"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="nama@email.com"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            className="pl-10 bg-background border-border"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Category Selection */}
                    <div className="space-y-3">
                      <Label>Kategori Pertanyaan *</Label>
                      <RadioGroup
                        value={formData.category}
                        onValueChange={(value) => handleInputChange("category", value)}
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {categories.map((category) => (
                            <div key={category.id} className="relative">
                              <RadioGroupItem value={category.id} id={category.id} className="sr-only" />
                              <Label
                                htmlFor={category.id}
                                className={`block p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
                                  formData.category === category.id
                                    ? "border-primary bg-primary/10"
                                    : "border-border bg-card hover:border-primary/50"
                                }`}
                              >
                                <div className="font-medium text-foreground">{category.label}</div>
                                <div className="text-xs text-muted-foreground mt-1">{category.description}</div>
                              </Label>
                            </div>
                          ))}
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subjek *</Label>
                      <Input
                        id="subject"
                        placeholder="Ringkasan singkat masalah atau pertanyaan"
                        value={formData.subject}
                        onChange={(e) => handleInputChange("subject", e.target.value)}
                        className="bg-background border-border"
                        required
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label htmlFor="message">Pesan *</Label>
                      <Textarea
                        id="message"
                        placeholder="Jelaskan pertanyaan atau masalah Anda secara detail..."
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        className="bg-background border-border min-h-32"
                        required
                      />
                      <p className="text-xs text-muted-foreground">
                        Semakin detail informasi yang Anda berikan, semakin cepat kami dapat membantu Anda.
                      </p>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      disabled={
                        !formData.name ||
                        !formData.email ||
                        !formData.category ||
                        !formData.subject ||
                        !formData.message
                      }
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Kirim Pesan
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Tips Menghubungi Kami</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-muted-foreground">
                        Sertakan nomor transaksi jika pertanyaan terkait top up
                      </p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-muted-foreground">
                        Lampirkan screenshot jika mengalami error atau masalah teknis
                      </p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-muted-foreground">
                        Gunakan email yang sama dengan akun PumaGaming Anda
                      </p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-muted-foreground">Jelaskan masalah secara detail dan kronologis</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Respon Time</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Live Chat</span>
                      <Badge className="bg-green-500/10 text-green-500 border-green-500/20">5 menit</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Email</span>
                      <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">2 jam</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Formulir Kontak</span>
                      <Badge className="bg-purple-500/10 text-purple-500 border-purple-500/20">4 jam</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-foreground mb-2">Butuh Bantuan Cepat?</h3>
                  <p className="text-sm text-muted-foreground mb-4">Untuk bantuan langsung, gunakan live chat kami</p>
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    💬 Buka Live Chat
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
