"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter } from "lucide-react"

export function GameFilters() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", label: "Semua Game", count: 50 },
    { id: "moba", label: "MOBA", count: 8 },
    { id: "battle-royale", label: "Battle Royale", count: 12 },
    { id: "fps", label: "FPS", count: 10 },
    { id: "rpg", label: "RPG", count: 15 },
    { id: "strategy", label: "Strategy", count: 5 },
  ]

  return (
    <section className="py-8 bg-card/30 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6 items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Cari game favorit Anda..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background border-border"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 items-center">
            <div className="flex items-center space-x-2 mr-4">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Kategori:</span>
            </div>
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
        </div>
      </div>
    </section>
  )
}
