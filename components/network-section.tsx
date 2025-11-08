"use client"

import type React from "react"

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import Link from "next/link"

const metros = [
  { name: "Frankfurt", angle: 0 },
  { name: "Amsterdam", angle: 60 },
  { name: "London", angle: 120 },
  { name: "New York", angle: 180 },
  { name: "Los Angeles", angle: 240 },
  { name: "Tokyo", angle: 300 },
]

export function NetworkSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeMetro, setActiveMetro] = useState(0)

  return (
    <section
      id="network"
      className="scroll-mt-24 py-16 sm:py-24 lg:py-32 relative overflow-hidden"
      ref={ref}
      aria-labelledby="network-heading"
    >
      {/* Section divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-gold/20 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-8 sm:mb-12"
        >
          <h2
            id="network-heading"
            className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-balance mb-4 sm:mb-6"
          >
            Global low-latency network — equal-priority gateways
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed mb-6 sm:mb-8">
            Active-active gateways in all major metros. With leader-aware routing, pre-warmed QUIC
            sessions and parallel submit (regional + global), we minimize propagation and inclusion latency — proof, not
            promises.
          </p>

          {/* Metro chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
            <TooltipProvider>
              {metros.map((metro, index) => (
                <Tooltip key={metro.name}>
                  <TooltipTrigger asChild>
                    <motion.button
                      onClick={() => setActiveMetro(index)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setActiveMetro(index)
                        }
                      }}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border text-xs sm:text-sm font-semibold transition-all duration-300 ${
                        activeMetro === index
                          ? "bg-gold-text text-background border-gold-text shadow-lg shadow-gold-text/20"
                          : "bg-surface border-border text-foreground hover:border-gold/50"
                      }`}
                      aria-label={`${metro.name} gateway`}
                    >
                      <span className="flex items-center gap-1.5 sm:gap-2">
                        <span
                          className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                            activeMetro === index ? "bg-background animate-pulse" : "bg-emerald-500 animate-pulse"
                          }`}
                          aria-label="online"
                        />
                        {metro.name}
                      </span>
                    </motion.button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-sm">
                      Equal-priority gateway. You'll be routed to the nearest low-latency path.
                    </p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </TooltipProvider>
          </div>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6"
        >
          <Link
            href="/methodology"
            className="px-6 py-3 rounded-lg border border-gold-text text-gold-text font-semibold hover:bg-gold-text/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-text focus-visible:ring-offset-2 focus-visible:ring-offset-background text-center"
          >
            Read methodology
          </Link>
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-xs text-muted-foreground text-center"
        >
          Performance varies with network conditions, slot timing, and priority-fee settings. No guarantees. Nothing herein is financial advice.
        </motion.p>
      </div>
    </section>
  )
}
