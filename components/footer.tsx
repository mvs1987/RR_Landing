"use client"

import Link from "next/link"
import { ArrowUp, Shield } from "lucide-react"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative border-t border-gold/20 bg-background">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 group"
              aria-label="Rust Rocket - Solana Trading Bot"
            >
              <img
                src="/logo-gold.svg"
                alt="Rust Rocket Logo"
                className="h-8 w-8 transition-transform duration-300 group-hover:scale-110"
                width={32}
                height={32}
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-gold via-gold-dark to-gold bg-clip-text text-transparent group-hover:from-gold-dark group-hover:via-gold group-hover:to-gold-dark transition-all duration-300">
                Rust Rocket
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md text-pretty">
              Trade Solana memecoins directly from Telegram with non-custodial MPC wallets and measured speed.
            </p>

            {/* Security Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5">
              <Shield className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">SOC2 Compliant</span>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="p-2.5 border border-border rounded-lg hover:border-gold/50 hover:bg-gold/5 transition-all group"
                aria-label="Telegram"
              >
                <svg
                  className="h-5 w-5 text-muted-foreground group-hover:text-gold-text transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.141.121.099.155.232.171.326.016.094.036.308.02.475z" />
                </svg>
              </a>
              <a
                href="#"
                className="p-2.5 border border-border rounded-lg hover:border-gold/50 hover:bg-gold/5 transition-all group"
                aria-label="Twitter"
              >
                <svg
                  className="h-5 w-5 text-muted-foreground group-hover:text-gold-text transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="p-2.5 border border-border rounded-lg hover:border-gold/50 hover:bg-gold/5 transition-all group"
                aria-label="Discord"
              >
                <svg
                  className="h-5 w-5 text-muted-foreground group-hover:text-gold-text transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.078.078 0 0 0-.084-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 0 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 0 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Product</h3>
            <nav className="flex flex-col space-y-2.5">
              <a href="/#pricing" className="text-sm text-muted-foreground hover:text-gold-text transition-colors">
                Pricing
              </a>
              <a href="/#network" className="text-sm text-muted-foreground hover:text-gold-text transition-colors">
                Network
              </a>
              <a href="/#security" className="text-sm text-muted-foreground hover:text-gold-text transition-colors">
                Security
              </a>
              <a href="/#referral" className="text-sm text-muted-foreground hover:text-gold-text transition-colors">
                Referral
              </a>
              <a href="/api/metrics" className="text-sm text-muted-foreground hover:text-gold-text transition-colors">
                API Docs
              </a>
            </nav>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Legal</h3>
            <nav className="flex flex-col space-y-2.5">
              <a href="/legal/terms" className="text-sm text-muted-foreground hover:text-gold-text transition-colors">
                Terms
              </a>
              <a href="/legal/privacy" className="text-sm text-muted-foreground hover:text-gold-text transition-colors">
                Privacy
              </a>
              <a href="/legal/disclaimer" className="text-sm text-muted-foreground hover:text-gold-text transition-colors">
                Disclaimer
              </a>
              <a href="/legal/risk-disclosure" className="text-sm text-muted-foreground hover:text-gold-text transition-colors">
                Risk Disclosure
              </a>
            </nav>
          </div>

          <div className="lg:col-span-1 flex lg:justify-end items-start">
            <button
              onClick={scrollToTop}
              className="p-3 border border-border rounded-lg hover:border-gold/50 hover:bg-gold/5 transition-all group"
              aria-label="Back to top"
            >
              <ArrowUp className="h-5 w-5 text-muted-foreground group-hover:text-gold-text group-hover:-translate-y-0.5 transition-all" />
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50">
          <p className="text-xs text-muted-foreground text-center">
            Performance varies with network conditions. No guarantees.
          </p>
        </div>
      </div>
    </footer>
  )
}
