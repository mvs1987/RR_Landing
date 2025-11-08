"use client"

import { motion } from "framer-motion"
import { Plus, Minus } from "lucide-react"
import { useState } from "react"

const faqs = [
  {
    question: "What is Rust Rocket?",
    answer:
      "Rust Rocket is a non-custodial Solana trading bot for Telegram. It combines one-tap trading, copy-trading, and a low-latency sniping engine powered by our own gateways in Frankfurt, Amsterdam, London, New York, Los Angeles, and Tokyo.",
  },
  {
    question: "How does Rust Rocket work?",
    answer:
      "Trades are executed through a relay-based, leader-aware routing system that connects directly to Solana validators. This minimizes network delay and enables same-block fills under typical conditions.",
  },
  {
    question: "How does Rust Rocket achieve low-latency execution?",
    answer:
      "Rust Rocket co-locates in major metros and uses multi-path submission via regional + global relays (bloXroute/Jito). Measured p50 latency ≈ 700 ms and same-block fill rate ≥ 75 %.",
  },
  {
    question: "What is sniping and how does Rust Rocket handle it safely?",
    answer:
      "Sniping means buying a token instantly at launch. Rust Rocket's Sniping Engine pre-detects Pump.fun and Bonk.fun deployments, pre-signs transactions, and applies risk filters like honeypot and liquidity checks before execution.",
  },
  {
    question: "Can I copy trade other wallets?",
    answer:
      "Yes. You can follow any Solana wallet, mirror its trades instantly, and set limits such as allocation %, trade frequency, and stop-conditions to manage risk.",
  },
  {
    question: "How are fees charged?",
    answer:
      "Fees range from 0.6 % to 1.5 %, depending on speed tier (Standard / Priority / Fast Track / Max Priority). There are no subscriptions — you pay only on executed trades.",
  },
  {
    question: "Is Rust Rocket custodial?",
    answer:
      "No. It's completely non-custodial. Users retain full key control via MPC / policy wallets or external wallets. Rust Rocket never asks for a seed phrase.",
  },
  {
    question: "Where is Rust Rocket operated from?",
    answer:
      "Rust Rocket International Ltd. operates from the Seychelles. Technical development is led by an independent, high-performance engineering firm based in Germany, ensuring world-class software quality, robust security, and clear legal separation from our operating entity.",
  },
  {
    question: "How can I buy SOL for trading?",
    answer:
      "Rust Rocket integrates an optional on-ramp powered by MoonPay (geo-gated). It lets users purchase SOL directly to their self-custody wallets.",
  },
  {
    question: "What are the current performance metrics?",
    answer:
      "Latest live metrics: p50 ≈ 700 ms, p95 ≈ 1.3 s, same-block ≥ 75 %. Metrics are updated every minute over a rolling 60-minute window and available as CSV or JSON export on the Speed page.",
  },
  {
    question: "How to Integrate with Prediction Markets?",
    answer:
      "Rust Rocket integrates with Jupiter Prediction Markets, which connects to Kalshi for event-based trading. You can trade on prediction markets directly through Telegram by selecting Jupiter pools in your DEX preferences. This enables betting on events, elections, and market outcomes using Solana's low-latency infrastructure. Visit our DEX Pools page to see live prediction market data and integration details.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" id="faq" aria-labelledby="faq-heading">
      {/* Radial gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <h2 id="faq-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Everything you need to know about Rust Rocket — Solana trading bot, sniping, copy trading, and fees
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full text-left p-6 rounded-xl border border-border bg-card hover:border-gold/30 transition-all duration-300"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold text-foreground pr-8 text-balance">{faq.question}</h3>
                    <div className="flex-shrink-0 w-6 h-6 rounded-full border border-border flex items-center justify-center group-hover:border-gold/50 group-hover:bg-gold/5 transition-all duration-300">
                      {openIndex === index ? (
                        <Minus className="w-4 h-4 text-gold" />
                      ) : (
                        <Plus className="w-4 h-4 text-muted-foreground group-hover:text-gold transition-colors" />
                      )}
                    </div>
                  </div>

                  {openIndex === index && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-border"
                    >
                      <p className="text-muted-foreground leading-relaxed text-pretty">{faq.answer}</p>
                    </motion.div>
                  )}
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <p className="text-sm text-muted-foreground/70 text-pretty">
              Performance varies with network conditions, slot timing, and priority-fee settings. No guarantees.
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 text-center"
          >
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <a
              href="https://t.me/rustrocket"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-gold hover:text-gold-dark font-medium transition-colors"
            >
              Join our Telegram community
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
