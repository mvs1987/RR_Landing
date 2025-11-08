"use client"

import { motion } from "framer-motion"
import { TrendingDown, Check } from "lucide-react"

export function SavingsCard() {
  const comparisons = [
    { amount: "1,000", standard: "6.00", competitor: "10.00", savings: "4.00" },
    { amount: "5,000", standard: "30.00", competitor: "50.00", savings: "20.00" },
    { amount: "10,000", standard: "60.00", competitor: "100.00", savings: "40.00" },
  ]

  return (
    <div className="gradient-border">
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingDown className="h-5 w-5 text-emerald-500" />
          <h3 className="text-xl font-bold">Savings vs 1% Fee</h3>
        </div>

        <div className="space-y-3">
          {comparisons.map((comp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border hover:border-emerald-500/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Check className="h-4 w-4 text-emerald-500" />
                <div>
                  <div className="text-sm font-medium">${comp.amount} USDC Trade</div>
                  <div className="text-xs text-muted-foreground">
                    ${comp.standard} vs ${comp.competitor}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-emerald-500">-${comp.savings}</div>
                <div className="text-xs text-muted-foreground">saved</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            With Standard (0.6%) profile. Savings increase with Priority, Fast Track, and Max Priority profiles still
            below 1%.
          </p>
        </div>
      </div>
    </div>
  )
}
