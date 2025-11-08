"use client"

import type React from "react"

import { Shield, KeyRound, Settings, AlertTriangle, Eye, BadgeCheck } from "lucide-react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"

const features = [
  {
    icon: Shield,
    title: "Non-custodial architecture",
    description: "MPC/policy wallets — you retain key control.",
    detail: "Your keys never leave your control. We never have custody.",
  },
  {
    icon: KeyRound,
    title: "No seed phrase ever",
    description: "We never ask you to paste a seed phrase.",
    detail: "Zero-knowledge architecture. Your seed stays with you.",
  },
  {
    icon: Settings,
    title: "Team controls & audit",
    description: "Per-trade limits, whitelists, approvals, audit-friendly logs.",
    detail: "Enterprise-grade controls with full audit trail.",
  },
  {
    icon: AlertTriangle,
    title: "Risk disclosure",
    description: "Digital asset trading involves risk; execution is best-effort.",
    detail: "No guarantees. Markets are volatile. Trade responsibly.",
  },
]

function TiltCard({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"])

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
      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}

export function SecuritySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <section id="security" className="scroll-mt-24 py-16 sm:py-24 lg:py-32 relative" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4 text-balance">
            Security & Control.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed">
            Your keys. Your policies. Enterprise-grade protections for non-custodial trading.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {features.map((feature, index) => (
            <TiltCard key={index} index={index}>
              <div
                className="gradient-border group h-full relative overflow-hidden"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: "linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent)",
                  }}
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                />
                <div className="p-4 sm:p-6 space-y-3 sm:space-y-4 relative z-10">
                  <motion.div
                    className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-secondary relative overflow-hidden"
                    animate={hoveredCard === index ? { scale: [1, 1.05, 1] } : {}}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-gold relative z-10" />
                  </motion.div>
                  <h3 className="text-base sm:text-lg font-bold text-foreground">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={hoveredCard === index ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-2 border-t border-border/50">
                      <p className="text-xs font-mono text-gold-text">{feature.detail}</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* SOC2 Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10">
            <BadgeCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <span className="text-sm font-semibold text-emerald-400">SOC2 Compliant</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 text-sm"
        >
          <a
            href="https://docs.rustrocket.io/security"
            target="_blank"
            rel="noopener noreferrer"
            className="group text-gold-text hover:text-gold transition-colors inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gold/20 hover:border-gold/50 hover:bg-gold/5"
            aria-label="Read Rust Rocket security policies (opens in new tab)"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            Read Security Policies
            <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
          <a
            href="https://docs.rustrocket.io/risk-disclosure"
            target="_blank"
            rel="noopener noreferrer"
            className="group text-gold-text hover:text-gold transition-colors inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gold/20 hover:border-gold/50 hover:bg-gold/5"
            aria-label="Read risk disclosure (opens in new tab)"
          >
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Read Risk Disclosure
            <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
