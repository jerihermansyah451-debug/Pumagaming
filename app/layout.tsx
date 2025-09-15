import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "PumaGaming - Top Up Game Online Aman & Cepat | Mobile Legends, Free Fire, Valorant",
  description:
    "Platform top up game online terpercaya untuk Mobile Legends, Free Fire, Valorant, PUBG, dan game populer lainnya. Proses cepat, aman, dan harga terjangkau.",
  keywords:
    "top up game online, top up Mobile Legends, top up Free Fire, PumaGaming, top up aman cepat, diamond ML, UC PUBG",
  generator: "PumaGaming",
  robots: "index, follow",
  openGraph: {
    title: "PumaGaming - Top Up Game Online Terpercaya",
    description: "Platform top up game online aman dan cepat untuk semua game favorit Anda",
    type: "website",
    locale: "id_ID",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
