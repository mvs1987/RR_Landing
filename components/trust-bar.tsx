"use client"

import type React from "react"

import { Shield, Zap, Percent } from "lucide-react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useRef } from "react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

function TiltBadge({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {children}
    </motion.div>
  )
}

export function TrustBar() {
  const badges = [
    {
      icon: Shield,
      text: "Non-custodial",
      tooltip: "Your keys never leave your device. Full self-custody with MPC wallet technology.",
    },
    {
      icon: Zap,
      text: "Measured speed",
      tooltip: "Real performance metrics from live trades. No marketing claims, just data.",
    },
    {
      icon: Percent,
      text: "Percentage-only fees",
      tooltip: "Pay only on executed trades. Tiered pricing from 0.6% to 1.5% based on volume.",
    },
  ]

  return (
    <section className="py-12 border-y border-border/50 relative overflow-hidden" aria-labelledby="trust-heading">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-gold/20 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="trust-heading" className="sr-only">Trust & Transparency</h2>
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 lg:gap-12">
          <TooltipProvider>
            {badges.map((badge, index) => (
              <TiltBadge key={index} index={index}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="group relative cursor-pointer">
                      {/* Gradient border container */}
                      <div className="absolute -inset-[1px] bg-gradient-to-r from-gold-text/50 via-emerald-500/30 to-gold-text/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />

                      {/* Badge content */}
                      <div className="relative flex items-center gap-3 px-5 py-3 rounded-full bg-surface border border-border/50 group-hover:border-gold-text/50 transition-all duration-300">
                        {/* Icon container with glow effect */}
                        <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-secondary group-hover:bg-gold-text/10 transition-colors duration-300">
                          {/* Pulsing glow on hover */}
                          <motion.div
                            className="absolute inset-0 rounded-full bg-gold-text/20 blur-md opacity-0 group-hover:opacity-100"
                            animate={{
                              scale: [1, 1.2, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "easeInOut",
                            }}
                          />
                          <badge.icon className="h-5 w-5 text-gold-text relative z-10 group-hover:scale-110 transition-transform duration-300" />
                        </div>

                        {/* Text with gradient on hover */}
                        <span className="text-sm font-semibold text-foreground group-hover:text-gold-text transition-colors duration-300">
                          {badge.text}
                        </span>

                        {/* Animated gradient sweep on hover */}
                        <motion.div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-full overflow-hidden pointer-events-none"
                          style={{
                            background: "linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent)",
                          }}
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        />
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <p className="text-sm">{badge.tooltip}</p>
                  </TooltipContent>
                </Tooltip>
              </TiltBadge>
            ))}
          </TooltipProvider>
        </div>
      </div>
    </section>
  )
}
