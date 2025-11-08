import { Link2, Users, Coins } from "lucide-react"

export function ReferralSection() {
  const steps = [
    {
      number: "1",
      icon: Link2,
      title: "Get your link",
      description: "Generate your unique referral link",
    },
    {
      number: "2",
      icon: Users,
      title: "Friends trade",
      description: "Share with your network",
    },
    {
      number: "3",
      icon: Coins,
      title: "Earn on realized fees",
      description: "Multi-level, time-boxed rewards",
    },
  ]

  return (
    <section id="referral" className="py-24 lg:py-32 relative">
      {/* Radial section divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-border to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">Referral Program</h2>
          <p className="text-lg text-muted-foreground text-pretty">Earn rewards when your network trades</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/30">
                    <step.icon className="h-8 w-8 text-gold" />
                  </div>
                  <div className="absolute -top-2 -right-2 flex items-center justify-center w-8 h-8 rounded-full bg-gold text-background text-sm font-bold">
                    {step.number}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden sm:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-border to-transparent"></div>
              )}
            </div>
          ))}
        </div>

        {/* VIP Tier Badge */}
        <div className="max-w-md mx-auto mb-8">
          <div className="rounded-xl border-2 border-gold/40 bg-gradient-to-br from-gold/10 to-gold/5 p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/20 mb-3">
              <Coins className="h-6 w-6 text-gold" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">VIP Tier</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Earn <span className="text-gold font-bold">25% bonus</span> on all referral rewards when you reach 10+ active referrals.
            </p>
            <p className="text-xs text-muted-foreground">
              Unlock exclusive benefits and higher reward rates as your network grows.
            </p>
          </div>
        </div>

        <p className="text-xs text-center text-muted-foreground">
          Rewards are paid on realized fees; anti-fraud rules apply.
        </p>
      </div>
    </section>
  )
}
