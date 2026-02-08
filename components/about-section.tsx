"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function AboutSection() {
  const scrollToGames = () => {
    const gamesSection = document.getElementById("games-section")
    gamesSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
        <div className="relative aspect-square lg:aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden ring-2 ring-primary/20 shadow-2xl shadow-primary/20">
          <Image src="/fortune-wheel.jpg" alt="Gaming Fortune" fill className="object-cover" priority />
        </div>

        <div className="space-y-6 sm:space-y-8">
          <div className="space-y-3 sm:space-y-4">
            <p className="text-xs sm:text-sm font-bold tracking-widest bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent uppercase">
              Playing Bar Gaming Solutions
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance leading-tight">
              <span className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                Who We Are
              </span>
            </h2>
          </div>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            At Playing Bar, we turn passion into play. As the creators behind the Playing Bar gaming experience, we're
            committed to delivering nonstop, high-quality gaming entertainment 24/7. Whether you're a casual player or a
            die-hard fan, this is your go-to hub for thrilling gameplay. Your ultimate gaming destination, offering
            nonstop excitement, top-tier service, and round-the-clock support for a seamless and unforgettable
            experience every time.
          </p>

          <Button
            size="lg"
            onClick={scrollToGames}
            className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 hover:from-yellow-400/90 hover:via-amber-500/90 hover:to-orange-500/90 text-slate-900 hover:text-slate-900 font-bold px-6 sm:px-8 py-5 sm:py-6 rounded-full shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 group text-sm sm:text-base"
          >
            PLAY FREE
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  )
}
