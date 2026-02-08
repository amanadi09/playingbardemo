import { Clock, UserPlus, Play, Shield, Trophy, Zap } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "24/7 Available",
    description: "Play anytime with 24/7 access—no interruptions, just non-stop gaming whenever you're ready.",
  },
  {
    icon: UserPlus,
    title: "Free Join",
    description: "Start gaming instantly with a free account—no hidden fees, just pure fun from the beginning.",
  },
  {
    icon: Play,
    title: "Play Anytime",
    description: "Enjoy your favorite games anywhere—at home, traveling, or on break, whenever the mood strikes.",
  },
  {
    icon: Shield,
    title: "Secure Gaming",
    description:
      "Your safety is our priority with encrypted transactions and secure payment options for peace of mind.",
  },
  {
    icon: Trophy,
    title: "Big Wins",
    description: "Experience the thrill of massive jackpots and exciting rewards that keep the excitement going.",
  },
  {
    icon: Zap,
    title: "Instant Play",
    description: "No downloads needed—jump straight into action with instant browser-based gaming technology.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="space-y-10 sm:space-y-12 lg:space-y-14">
        <div className="text-center space-y-4 sm:space-y-5">
          <p className="text-xs sm:text-sm font-bold tracking-widest bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent uppercase">
            Playing Bar Gaming Solutions
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              Why Choose Us?
            </span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            At Playing Bar, we provide innovative, engaging, and top-quality games that captivate players worldwide.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative bg-card/80 backdrop-blur-sm border-2 border-border/50 rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-7 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:scale-[1.02]"
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-primary/30">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-slate-900" />
                  </div>
                  <div className="space-y-2 sm:space-y-2.5 flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-foreground tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
