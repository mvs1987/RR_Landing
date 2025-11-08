"use client"

import { Search, Zap, Shield, BarChart3, Settings } from "lucide-react"
import { useEffect, useRef } from "react"
import { trackSectionView } from "@/lib/analytics"

const flowSteps = [
  {
    icon: Search,
    title: "Discover",
    description:
      "Find alpha faster with live feeds from Pump.fun and Bonk.fun. Follow smart wallets you trust and use built-in filters for liquidity floor, renounced mint, and tax / honeypot flags.",
  },
  {
    icon: Zap,
    title: "Execute",
    description:
      "Trade in Telegram with one-tap buy / sell actions or pro-level order tickets. Leader-aware routing and regional + global submit paths minimize latency and maximize same-block fills.",
  },
  {
    icon: Shield,
    title: "Protect",
    description:
      "Stay safe with auto-sell (trailing, take-profit and stop-loss), dynamic slippage guard, and real-time risk checks that block malicious tokens before execution.",
  },
  {
    icon: BarChart3,
    title: "Analyze",
    description:
      "Track your portfolio and PnL, export history, and verify live speed metrics (p50 / p95 latency & same-block rate). Optional copy-metrics show same-slot rate and copy-lag Δ.",
  },
  {
    icon: Settings,
    title: "Automate",
    description:
      "Set strategies and let them run: copy-trading with allocation and guardrails, presets (Safe Starter, Momentum, Copy Pro, Snipe Launch, Trailing Auto-sell), plus TWAP / DCA coming soon.",
  },
]

export function TradingFlowSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    console.log("[v0] TradingFlowSection mounted")
    console.log("[v0] Section element:", sectionRef.current)
    console.log("[v0] Section visible:", sectionRef.current?.offsetHeight)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            trackSectionView("trading_flow", "Trading Flow")
            observer.disconnect()
          }
        })
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="trading-flow"
      aria-labelledby="trading-flow-title"
      className="relative border-t border-border bg-background py-16 sm:py-24"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 id="trading-flow-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            What the bot does — end-to-end trading flow
          </h2>
          <p className="text-lg text-muted-foreground">
            From discovery to execution, risk controls, analytics and automation — one tap for beginners, depth for
            pros.
          </p>
        </div>

        {/* Flow Cards - Removed framer-motion animations for debugging */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {flowSteps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.title}
                className="group relative rounded-2xl bg-card p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-border"
              >
                <div className="relative">
                  {/* Icon */}
                  <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-2 text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
