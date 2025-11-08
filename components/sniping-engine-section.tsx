"use client"

import { Target, Rocket, Shield, Database } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { trackSectionView } from "@/lib/analytics"
import { Button } from "@/components/ui/button"

const snipingCards = [
  {
    icon: Target,
    title: "Direct launch detection",
    description:
      "Rust Rocket monitors Pump.fun and Bonk.fun programs on-chain in real time. As soon as a new pair deploys, the engine pre-builds and signs a transaction in milliseconds — ready for instant execution.",
  },
  {
    icon: Rocket,
    title: "Leader-aware submit engine",
    description:
      "Transactions are pre-routed to the nearest validator leader via our own gateways in FRA, AMS, LON, NY, LA and TYO. Parallel regional + global submit with dynamic priority fees maximizes same-block inclusion.",
  },
  {
    icon: Shield,
    title: "Built-in risk controls",
    description:
      "Sniping is fast but never blind. Auto-slippage adjustment, honeypot / tax filters and liquidity floor checks protect your trades before they hit the chain.",
  },
]

export function SnipingEngineSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    console.log("[v0] SnipingEngineSection mounted")
    console.log("[v0] Section element:", sectionRef.current)
    console.log("[v0] Section visible:", sectionRef.current?.offsetHeight)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            trackSectionView("sniping_engine", "Sniping Engine")
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="sniping-engine"
      className="scroll-mt-24 relative border-t border-border bg-background py-16 sm:py-24"
      aria-labelledby="sniping-engine-title"
    >
      {/* Optional background chart illustration - lazy loaded for mobile performance */}
      {isVisible && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.02]" aria-hidden="true">
          <svg className="w-full h-full" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M0,200 Q300,100 600,150 T1200,100"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              fill="none"
              opacity="0.2"
            />
            <path
              d="M0,250 Q300,180 600,200 T1200,180"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              fill="none"
              opacity="0.15"
            />
          </svg>
        </div>
      )}

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 id="sniping-engine-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Sniping Engine — milliseconds that matter
          </h2>
          <p className="text-lg text-muted-foreground">
            Catch new tokens the moment they launch — powered by low-latency relays, our own gateways, and a built-in
            safety layer.
          </p>
        </div>

        {/* Cards - Removed framer-motion animations for debugging */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {snipingCards.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.title}
                className="group relative rounded-2xl bg-card p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-border"
              >
                <div className="relative">
                  {/* Icon */}
                  <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{card.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mb-8">
          <Button
            asChild
            variant="outline"
            className="border-gold-text/20 hover:border-gold-text/40 hover:bg-gold-text/5 bg-transparent"
          >
            <a href="/dex-pools" className="flex items-center gap-2">
              <Database className="h-4 w-4" />
              View Supported DEX Pools
            </a>
          </Button>
        </div>

        {/* Footnote */}
        <p className="text-center text-sm text-muted-foreground max-w-3xl mx-auto">
          Performance varies with network conditions, slot timing, and priority-fee settings. No guarantees. Nothing herein is financial advice.
        </p>
      </div>
    </section>
  )
}
