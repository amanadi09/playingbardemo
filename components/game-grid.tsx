import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play } from "lucide-react"

const games = [
  {
    id: 1,
    title: "Vblink",
    image: "/slot-machine-neon-casino.jpg",
    players: "12.3K",
    category: "Slots",
  },
  {
    id: 2,
    title: "UltraPanda",
    image: "/blackjack-cards-casino-table.jpg",
    players: "8.5K",
    category: "Table",
  },
  {
    id: 3,
    title: "Golden Treasure",
    image: "/western-cowboy-shooter-game.jpg",
    players: "15.7K",
    category: "Action",
  },
  {
    id: 4,
    title: "Orion Stars",
    image: "/treasure-hunt-adventure-pirate.jpg",
    players: "9.2K",
    category: "Adventure",
  },
  {
    id: 5,
    title: "FireKirin",
    image: "/fortune-wheel-lucky-spin.jpg",
    players: "18.4K",
    category: "Casual",
  },
  {
    id: 6,
    title: "Panda Master",
    image: "/poker-chips-cards-tournament.jpg",
    players: "11.8K",
    category: "Table",
  },
  {
    id: 7,
    title: "Blue Dragon",
    image: "/crystal-gems-matching-puzzle.jpg",
    players: "14.1K",
    category: "Puzzle",
  },
  {
    id: 8,
    title: "Riversweeps",
    image: "/racing-cars-track-competition.jpg",
    players: "16.9K",
    category: "Racing",
  },
  {
    id: 9,
    title: "Juwa City",
    image: "/jackpot-coins-winning-slots.jpg",
    players: "22.5K",
    category: "Slots",
  },
  {
    id: 10,
    title: "Galaxy World",
    image: "/battle-arena-fighting-combat.jpg",
    players: "13.3K",
    category: "Action",
  },
  {
    id: 11,
    title: "GameRoom",
    image: "/placeholder.svg?height=300&width=400",
    players: "7.6K",
    category: "Adventure",
  },
  {
    id: 12,
    title: "E-Game",
    image: "/placeholder.svg?height=300&width=400",
    players: "19.8K",
    category: "Casual",
  },
  {
    id: 13,
    title: "Juwa 2.0",
    image: "/placeholder.svg?height=300&width=400",
    players: "19.8K",
    category: "Casual",
  },
  {
    id: 14,
    title: "Cash Machine",
    image: "/placeholder.svg?height=300&width=400",
    players: "19.8K",
    category: "Casual",
  },
  {
    id: 15,
    title: "GameVault",
    image: "/placeholder.svg?height=300&width=400",
    players: "19.8K",
    category: "Casual",
  },
  {
    id: 16,
    title: "MilkyWay",
    image: "/placeholder.svg?height=300&width=400",
    players: "19.8K",
    category: "Casual",
  },
]

export function GameGrid() {
  return (
    <div className="space-y-6 sm:space-y-8" id="games-section">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
          Popular Games
        </h2>
        <Badge
          variant="outline"
          className="text-muted-foreground border-primary/40 px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm w-fit"
        >
          {games.length} Games Available
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
        {games.map((game) => (
          <Card
            key={game.id}
            className="group relative overflow-hidden border-border/50 bg-card hover:border-primary/60 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/30 cursor-pointer hover:scale-[1.02] rounded-xl sm:rounded-2xl"
          >
            <CardContent className="p-0">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={game.image || "/placeholder.svg"}
                  alt={game.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
                  <Badge className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 text-slate-900 border-0 shadow-lg text-xs font-semibold">
                    {game.category}
                  </Badge>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 text-slate-900 rounded-full p-4 sm:p-5 transform scale-75 group-hover:scale-100 transition-transform duration-500 shadow-2xl">
                    <Play className="h-6 w-6 sm:h-8 sm:w-8 fill-current" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-5">
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-foreground mb-1 sm:mb-1.5 tracking-tight">
                    {game.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium">{game.players} players</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
