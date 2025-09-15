"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: "Ahmad Rizki",
      game: "Mobile Legends",
      rating: 5,
      comment: "Proses top up sangat cepat, hanya butuh beberapa detik diamond langsung masuk. Harga juga kompetitif!",
      avatar: "/male-gamer-avatar.png",
    },
    {
      id: 2,
      name: "Sari Dewi",
      game: "Free Fire",
      rating: 5,
      comment: "Customer service sangat responsif dan membantu. Top up FF di sini selalu lancar tanpa masalah.",
      avatar: "/female-gamer-avatar.png",
    },
    {
      id: 3,
      name: "Budi Santoso",
      game: "PUBG Mobile",
      rating: 5,
      comment: "Sudah langganan top up di PumaGaming hampir 2 tahun. Selalu puas dengan pelayanannya!",
      avatar: "/male-gamer-avatar-2.jpg",
    },
    {
      id: 4,
      name: "Maya Putri",
      game: "Valorant",
      rating: 5,
      comment: "Website mudah digunakan, pembayaran banyak pilihan. Recommended banget untuk top up game!",
      avatar: "/female-gamer-avatar-2.jpg",
    },
    {
      id: 5,
      name: "Doni Pratama",
      game: "Honor of Kings",
      rating: 5,
      comment: "Harga termurah yang pernah saya temukan dengan kualitas service terbaik. Mantap PumaGaming!",
      avatar: "/male-gamer-avatar-3.jpg",
    },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Apa Kata Mereka?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Testimoni dari ribuan gamer yang telah mempercayai PumaGaming
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
                <div className="flex-shrink-0">
                  <img
                    src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-primary"
                  />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <Quote className="w-8 h-8 text-primary mb-4 mx-auto md:mx-0" />
                  <p className="text-lg text-foreground mb-4 italic">"{testimonials[currentIndex].comment}"</p>

                  <div className="space-y-2">
                    <div className="flex items-center justify-center md:justify-start space-x-1">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-primary fill-current" />
                      ))}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{testimonials[currentIndex].name}</div>
                      <div className="text-sm text-muted-foreground">Player {testimonials[currentIndex].game}</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-center space-x-4 mt-6">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
