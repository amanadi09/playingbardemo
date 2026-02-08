"use client"

import { useRef } from "react"

const bannerGames = [
  {
    id: 1,
    title: "Orion Stars",
    image: "/cyberpunk-neon-gaming-action.jpg",
    tag: "NEW",
  },
  {
    id: 2,
    title: "Golden Treasure",
    image: "/fantasy-dragon-medieval-adventure.jpg",
    tag: "HOT",
  },
  {
    id: 3,
    title: "BlueDragon",
    image: "/space-sci-fi-arcade-shooter.jpg",
    tag: "TRENDING",
  },
  {
    id: 4,
    title: "FireKirin",
    image: "/racing-cars-neon-speed.jpg",
    tag: "POPULAR",
  },
  {
    id: 5,
    title: "Juwa City",
    image: "/fantasy-warriors-magic-battle.jpg",
    tag: "FEATURED",
  },
]

export function BannerCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <div className="relative overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl border-2 border-primary/40 shadow-2xl shadow-primary/30">
      <div className="overflow-hidden">
        <div
          ref={scrollRef}
          className="flex animate-scroll"
          style={{
            width: `${bannerGames.length * 2 * 100}%`,
          }}
        >
          {[...bannerGames, ...bannerGames].map((game, index) => (
            <div
              key={`${game.id}-${index}`}
              className="relative flex-shrink-0 w-full"
              style={{ width: `${100 / (bannerGames.length * 2)}%` }}
            >
              <div className="relative h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-full">
                <img src={game.image || "/placeholder.svg"} alt={game.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 lg:bottom-8 lg:left-8 lg:right-8">
                  <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 lg:px-5 bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-900 text-xs sm:text-sm md:text-base lg:text-lg font-bold rounded-full mb-2 sm:mb-3 lg:mb-4 shadow-lg uppercase tracking-wider">
                    {game.tag}
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground drop-shadow-2xl tracking-tight">
                    {game.title}
                  </h2>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
