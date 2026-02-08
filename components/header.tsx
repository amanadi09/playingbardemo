"use client"

import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center flex-shrink-0">
            <div className="text-xl sm:text-2xl lg:text-3xl font-black tracking-wider">
              <span className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 bg-clip-text text-transparent drop-shadow-lg">
                PLAYING
              </span>
              <span className="ml-1 bg-gradient-to-r from-amber-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg">
                BAR
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="outline"
              size="sm"
              className="font-semibold border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300 bg-transparent text-xs sm:text-sm px-3 sm:px-4 h-9 sm:h-10"
            >
              <span className="hidden xs:inline">Login</span>
              <span className="xs:hidden">Log In</span>
            </Button>
            <Button
              size="sm"
              className="font-semibold bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 hover:from-yellow-500/90 hover:via-amber-500/90 hover:to-orange-500/90 shadow-lg shadow-primary/25 transition-all duration-300 text-xs sm:text-sm px-3 sm:px-4 h-9 sm:h-10 text-slate-900 hover:text-slate-900"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
