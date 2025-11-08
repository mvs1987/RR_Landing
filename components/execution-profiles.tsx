"use client"

import { InfoIcon } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function ExecutionProfiles() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const profiles = [
    {
      name: "Standard",
      fee: "0.6%",
      description: "Efficient routing for everyday trades",
      recommendedFor: "everyday trades",
    },
    {
      name: "Priority",
      fee: "0.9%",
      description: "Elevated execution during active markets",
      recommendedFor: "active markets",
    },
    {
      name: "Fast Track",
      fee: "1.2%",
      description: "Priority routes for sniping and copy trading",
      recommendedFor: "sniping & copy",
    },
    {
      name: "Max Priority",
      fee: "≤1.5%",
      description: "Maximum pre-emption for peak congestion",
      recommendedFor: "extreme congestion",
      tooltip: "Use only in extreme congestion when other profiles may experience delays",
    },
  ]

  return (
    <section id="pricing" className="scroll-mt-24 py-16 sm:py-24 lg:py-32 relative" ref={ref}>
      {/* Radial section divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-border to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4 text-balance">
            Execution Profiles
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground text-pretty">
            Choose the right speed tier for your trading strategy. Pay only on execution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {profiles.map((profile, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TooltipProvider>
                <div className="gradient-border group hover:scale-[1.02] transition-transform duration-300">
                  <div className="p-4 sm:p-6 space-y-3 sm:space-y-4 h-full">
                    <div className="flex items-start justify-between">
                      <h3 className="text-lg sm:text-xl font-bold text-foreground">{profile.name}</h3>
                      {profile.tooltip && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              className="text-muted-foreground hover:text-foreground"
                              aria-label="More information"
                            >
                              <InfoIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <p className="text-sm">{profile.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      )}
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-gold-text">{profile.fee}</div>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{profile.description}</p>
                    <div className="pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        Recommended for: <span className="text-foreground">{profile.recommendedFor}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </TooltipProvider>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-4xl mx-auto space-y-4 text-center"
        >
          <p className="text-sm text-muted-foreground leading-relaxed">
            You pay only on executed trades. DEX/network/priority fees may apply; we show the estimated total cost
            before you execute.
          </p>
        </motion.div>
      </div>

      {/* Performance disclaimer */}
      <div className="mt-12 text-center">
        <p className="text-sm text-muted-foreground/70 text-pretty max-w-2xl mx-auto">
          Performance varies with network conditions, slot timing, and priority-fee settings. No guarantees. Nothing herein is financial advice.
        </p>
      </div>
    </section>
  )
}
