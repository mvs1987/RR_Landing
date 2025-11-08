"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Database, Shield } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"
import useSWR from "swr"
import { trackCtaClick } from "@/lib/analytics"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function HeroSection() {
  const { data: metrics } = useSWR("/api/metrics/summary", fetcher, {
    refreshInterval: 60000, // Refresh every 60 seconds
    revalidateOnFocus: false,
  })

  const showMetrics = metrics?.status === "ok"
  const p50Value = showMetrics ? metrics.p50 : "—"
  const p95Value = showMetrics ? metrics.p95 : "—"
  const sameBlockValue = showMetrics ? metrics.sameBlockRate : "—"
  const sampleSize = metrics?.sampleSize || 0

  // Determine status colors based on targets
  const p50Status = showMetrics && metrics.targets 
    ? (metrics.p50 <= metrics.targets.p50 ? "text-emerald-400" : metrics.p50 <= metrics.targets.p50 * 1.2 ? "text-amber-400" : "text-red-400")
    : "text-muted-foreground"
  const p95Status = showMetrics && metrics.targets
    ? (metrics.p95 <= metrics.targets.p95 ? "text-emerald-400" : metrics.p95 <= metrics.targets.p95 * 1.2 ? "text-amber-400" : "text-red-400")
    : "text-muted-foreground"
  const sameBlockStatus = showMetrics && metrics.targets
    ? (metrics.sameBlockRate >= metrics.targets.sameBlockRate ? "text-emerald-400" : metrics.sameBlockRate >= metrics.targets.sameBlockRate * 0.9 ? "text-amber-400" : "text-red-400")
    : "text-muted-foreground"

  return (
    <section className="relative overflow-hidden pt-20 pb-24 sm:pt-24 sm:pb-32 lg:pt-32 lg:pb-40">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* ARIA live region for real-time metrics */}
        <div aria-live="polite" aria-atomic="true" className="sr-only">
          {showMetrics ? `Current metrics: p50 latency ${p50Value}ms, p95 latency ${p95Value}ms, same-block rate ${sameBlockValue}%. Sample size: ${sampleSize}` : "Metrics loading"}
        </div>
        {/* Orbital background decoration */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
          <svg viewBox="0 0 800 800" className="w-full h-full opacity-20" style={{ filter: "blur(1px)" }}>
            <ellipse
              cx="400"
              cy="400"
              rx="350"
              ry="200"
              fill="none"
              stroke="url(#orbital-gradient)"
              strokeWidth="1"
              transform="rotate(-15 400 400)"
            />
            <defs>
              <linearGradient id="orbital-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-balance leading-tight">
                Trade Solana memecoins directly from Telegram — starting at <span className="text-gold-text">0.6%</span>{" "}
                per executed trade.
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed max-w-2xl">
                Non-custodial MPC wallets. Measured speed (p50/p95 & same-block). No subscriptions — pay only on
                execution. Built on low-latency relay routing for consistent execution.
              </p>

              {/* Real-Time Metrics Tiles */}
              {showMetrics && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="grid grid-cols-3 gap-2 sm:gap-3 mt-6"
                >
                  <div className="rounded-lg border border-border bg-card/50 p-3 sm:p-4 backdrop-blur-sm">
                    <div className="text-xs sm:text-sm text-muted-foreground mb-1">p50 Latency</div>
                    <div className={`text-lg sm:text-xl font-bold ${p50Status}`}>
                      {p50Value}{typeof p50Value === 'number' ? 'ms' : ''}
                    </div>
                    {sampleSize > 0 && (
                      <div className="text-xs text-muted-foreground mt-1">N={sampleSize}</div>
                    )}
                  </div>
                  <div className="rounded-lg border border-border bg-card/50 p-3 sm:p-4 backdrop-blur-sm">
                    <div className="text-xs sm:text-sm text-muted-foreground mb-1">p95 Latency</div>
                    <div className={`text-lg sm:text-xl font-bold ${p95Status}`}>
                      {p95Value}{typeof p95Value === 'number' ? 'ms' : ''}
                    </div>
                    {sampleSize > 0 && (
                      <div className="text-xs text-muted-foreground mt-1">N={sampleSize}</div>
                    )}
                  </div>
                  <div className="rounded-lg border border-border bg-card/50 p-3 sm:p-4 backdrop-blur-sm">
                    <div className="text-xs sm:text-sm text-muted-foreground mb-1">Same-Block</div>
                    <div className={`text-lg sm:text-xl font-bold ${sameBlockStatus}`}>
                      {sameBlockValue}{typeof sameBlockValue === 'number' ? '%' : ''}
                    </div>
                    {sampleSize > 0 && (
                      <div className="text-xs text-muted-foreground mt-1">N={sampleSize}</div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Non-custodial Warning Banner */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 mt-4"
              >
                <Shield className="h-4 w-4 text-emerald-400 flex-shrink-0" aria-hidden="true" />
                <p className="text-xs sm:text-sm text-emerald-400">
                  <span className="font-medium">Full Control – No Seed Required</span> Your keys never leave your device.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
            >
              <Button
                size="lg"
                className="bg-gold hover:bg-gold-dark text-background font-semibold group w-full sm:w-auto"
                aria-label="Start trading with Rust Rocket bot on Telegram"
                onClick={() => trackCtaClick('hero', 'start_trading_telegram')}
              >
                Start Trading in Telegram
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-secondary bg-transparent w-full sm:w-auto"
                aria-label="View available execution profiles and pricing"
                onClick={() => trackCtaClick('hero', 'view_execution_profiles')}
              >
                View Execution Profiles
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gold-text/20 hover:border-gold-text/40 hover:bg-gold-text/5 bg-transparent w-full sm:w-auto"
                aria-label="View supported DEX pools and liquidity data"
                onClick={() => trackCtaClick('hero', 'view_dex_pools')}
                asChild
              >
                <a href="/dex-pools">
                  <Database className="mr-2 h-4 w-4" />
                  View DEX Pools
                </a>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="text-muted-foreground hover:text-foreground w-full sm:w-auto"
                aria-label="Watch demo video of Rust Rocket trading bot"
              >
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative hidden sm:block"
          >
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square">
                <Image
                  src="/rust-rocket-logo-hero.svg"
                  alt="Rust Rocket Logo - Solana Trading Bot"
                  width={600}
                  height={600}
                  className="w-full h-full object-contain drop-shadow-2xl"
                  priority
                />
                {/* Decorative glow effect */}
                <div className="absolute inset-0 bg-gradient-radial from-gold/20 via-gold/5 to-transparent blur-3xl -z-10" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
