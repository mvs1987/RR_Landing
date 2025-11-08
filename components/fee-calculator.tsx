"use client"

import { useState, memo } from "react"
import { Calculator } from "lucide-react"

export const FeeCalculator = memo(function FeeCalculator() {
  const [amount, setAmount] = useState("1000")
  const [currency, setCurrency] = useState<"USDC" | "SOL">("USDC")
  const [selectedProfile, setSelectedProfile] = useState(0.6)

  const profiles = [
    { name: "Standard", fee: 0.6 },
    { name: "Priority", fee: 0.9 },
    { name: "Fast Track", fee: 1.2 },
    { name: "Max Priority", fee: 1.5 },
  ]

  const numAmount = Number.parseFloat(amount) || 0
  const feeAmount = (numAmount * selectedProfile) / 100
  const totalCost = numAmount + feeAmount

  return (
    <div className="gradient-border">
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <Calculator className="h-5 w-5 text-gold-text" />
          <h3 className="text-xl font-bold">Fee Calculator</h3>
        </div>

        {/* Currency Toggle */}
        <div className="flex gap-2 p-1 bg-background/50 rounded-lg border border-border" role="tablist" aria-label="Select currency">
          <button
            onClick={() => setCurrency("USDC")}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              currency === "USDC"
                ? "bg-gold-text/10 text-gold-text border border-gold-text/20"
                : "text-muted-foreground hover:text-foreground"
            }`}
            role="tab"
            aria-selected={currency === "USDC"}
            aria-controls="trade-amount"
            id="currency-usdc"
          >
            USDC
          </button>
          <button
            onClick={() => setCurrency("SOL")}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              currency === "SOL"
                ? "bg-gold-text/10 text-gold-text border border-gold-text/20"
                : "text-muted-foreground hover:text-foreground"
            }`}
            role="tab"
            aria-selected={currency === "SOL"}
            aria-controls="trade-amount"
            id="currency-sol"
          >
            SOL
          </button>
        </div>

        {/* Amount Input */}
        <div className="space-y-2">
          <label htmlFor="trade-amount" className="text-sm text-muted-foreground">
            Trade Amount
          </label>
          <div className="relative">
            <input
              id="trade-amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-lg font-medium focus:outline-none focus:ring-2 focus:ring-gold-text/20"
              placeholder="1000"
              min="0"
              step="0.01"
              aria-describedby="currency-unit"
            />
            <span
              id="currency-unit"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium"
            >
              {currency}
            </span>
          </div>
        </div>

        {/* Profile Selection */}
        <div className="space-y-2">
          <label className="text-sm text-muted-foreground">Execution Profile</label>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-labelledby="profile-label">
            {profiles.map((profile) => (
              <button
                key={profile.fee}
                onClick={() => setSelectedProfile(profile.fee)}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  selectedProfile === profile.fee
                    ? "bg-gold-text/10 text-gold-text border border-gold-text/20"
                    : "bg-background/50 text-muted-foreground border border-border hover:border-gold-text/30"
                }`}
                role="radio"
                aria-checked={selectedProfile === profile.fee}
                aria-label={`Select ${profile.name} execution profile with ${profile.fee}% fee`}
              >
                {profile.name} ({profile.fee}%)
              </button>
            ))}
          </div>
        </div>

        {/* Dual Display Results */}
        <div className="pt-4 border-t border-border space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Fee Amount</span>
            <span className="text-lg font-bold text-gold-text">
              {feeAmount.toFixed(2)} {currency}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Total Cost</span>
            <span className="text-xl font-bold">
              {totalCost.toFixed(2)} {currency}
            </span>
          </div>
          <div className="pt-2 text-xs text-muted-foreground text-center">
            Excludes DEX/network/priority fees (shown before execution)
          </div>
        </div>
      </div>
    </div>
  )
})
