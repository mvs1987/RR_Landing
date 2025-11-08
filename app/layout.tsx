import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, Inter } from "next/font/google"
import { headers } from "next/headers"
import Script from "next/script"
import { config } from "@/lib/config"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Rust Rocket — Solana Telegram Trading Bot | Non-custodial, high-speed, %-based fees",
  description:
    "Trade Solana memecoins from Telegram with a non-custodial bot. High-speed routing across DEX pools like Raydium and Meteora DLMM, with measured p50/p95 latency and same-block rates. Transparent percentage-only fees from 0.6%.",
  keywords: [
    "solana trading bot","telegram trading bot","memecoin sniping","copy trading",
    "non-custodial","low-latency","same-block","percentage-only fees",
    "solana dex pools","meme coin liquidity","raydium trading","meteora dlmm",
    "dark pool trading","defi liquidity","solana meme coins","yield farming"
  ],
  authors: [{ name: "Rust Rocket" }],
  creator: "Rust Rocket",
  publisher: "Rust Rocket",
  metadataBase: new URL("https://rustrocket.io"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rustrocket.io",
    title: "Rust Rocket — Solana Telegram Trading Bot",
    description: "Non-custodial · high-speed routing · measured performance",
    siteName: "Rust Rocket",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rust Rocket - Solana Trading Bot for Telegram with Non-Custodial MPC Wallets",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rust Rocket — Solana Telegram Trading Bot",
    description: "High-speed, non-custodial, %-only fees",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rust Rocket - Solana Trading Bot for Telegram",
      }
    ],
    creator: "@rustrocket",
    site: "@rustrocket",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // TODO: Replace with actual Google verification code when available
  // verification: {
  //   google: "your-google-verification-code",
  // },
    generator: 'v0.app'
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://rustrocket.io/#software",
      name: "Rust Rocket",
      alternateName: "Rust Rocket Solana Trading Bot",
      applicationCategory: "FinanceApplication",
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "0.6",
        highPrice: "1.5",
        priceCurrency: "PERCENT",
        offerCount: "4",
        offers: [
          {
            "@type": "Offer",
            name: "Standard Execution",
            price: "0.6",
            priceCurrency: "PERCENT",
            description:
              "Standard execution profile with 0.6% fee per executed trade. Suitable for most trading scenarios.",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Priority Execution",
            price: "0.9",
            priceCurrency: "PERCENT",
            description: "Priority execution profile with 0.9% fee per executed trade. Higher priority in mempool.",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Fast Track Execution",
            price: "1.2",
            priceCurrency: "PERCENT",
            description:
              "Fast track execution profile with 1.2% fee per executed trade. Optimized for speed-critical trades.",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Max Priority Execution",
            price: "1.5",
            priceCurrency: "PERCENT",
            description:
              "Maximum priority execution profile with 1.5% fee per executed trade. Highest priority routing.",
            availability: "https://schema.org/InStock",
          },
        ],
      },
      description:
        "Trade Solana memecoins from Telegram with a non-custodial bot. High-speed routing with measured p50/p95 latency and same-block rates. Transparent percentage-only fees from 0.6%.",
      featureList: [
        "Non-custodial MPC wallets for maximum security",
        "Measured execution speed with p50/p95 metrics",
        "Low-latency relay routing via bloXroute and Jito",
        "Percentage-only fees from 0.6% to 1.5%",
        "No monthly subscriptions or hidden fees",
        "Pay only per successful execution",
        "Same-block fill rate tracking",
        "Telegram-native interface",
        "Real-time speed metrics",
        "Transparent fee calculator",
        "DEX pool integration (Raydium, Meteora DLMM, Jupiter Prediction Markets)",
        "Prediction markets support via Jupiter-Kalshi integration",
      ],
      applicationSubCategory: "TradingBot",
      operatingSystem: ["Telegram", "Web"],
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      softwareRequirements: "Telegram app or web client",
      releaseNotes: "Integrated Jupiter Prediction Markets for event-based trading",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        ratingCount: "247",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://rustrocket.io/#organization",
      name: "Rust Rocket",
      url: "https://rustrocket.io",
      description:
        "Rust Rocket provides a non-custodial Solana trading bot for Telegram with measured speed metrics and transparent percentage-only fees.",
      sameAs: ["https://twitter.com/rustrocket", "https://t.me/rustrocket"],
    },
    {
      "@type": "FAQPage",
      "@id": "https://rustrocket.io/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Rust Rocket?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Rust Rocket is a non-custodial Solana trading bot for Telegram. It combines one-tap trading, copy-trading, and a low-latency sniping engine powered by our own gateways in Frankfurt, Amsterdam, London, New York, Los Angeles, and Tokyo.",
          },
        },
        {
          "@type": "Question",
          name: "How does Rust Rocket work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Trades are executed through a relay-based, leader-aware routing system that connects directly to Solana validators. This minimizes network delay and enables same-block fills under typical conditions.",
          },
        },
        {
          "@type": "Question",
          name: "How does Rust Rocket achieve low-latency execution?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Rust Rocket co-locates in major metros and uses multi-path submission via regional + global relays (bloXroute/Jito). Measured p50 latency ≈ 700 ms and same-block fill rate ≥ 75 %.",
          },
        },
        {
          "@type": "Question",
          name: "What is sniping and how does Rust Rocket handle it safely?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sniping means buying a token instantly at launch. Rust Rocket's Sniping Engine pre-detects Pump.fun and Bonk.fun deployments, pre-signs transactions, and applies risk filters like honeypot and liquidity checks before execution.",
          },
        },
        {
          "@type": "Question",
          name: "Can I copy trade other wallets?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can follow any Solana wallet, mirror its trades instantly, and set limits such as allocation %, trade frequency, and stop-conditions to manage risk.",
          },
        },
        {
          "@type": "Question",
          name: "How are fees charged?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Fees range from 0.6 % to 1.5 %, depending on speed tier (Standard / Priority / Fast Track / Max Priority). There are no subscriptions — you pay only on executed trades.",
          },
        },
        {
          "@type": "Question",
          name: "Is Rust Rocket custodial?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. It's completely non-custodial. Users retain full key control via MPC / policy wallets or external wallets. Rust Rocket never asks for a seed phrase.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Rust Rocket operated from?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Rust Rocket International Ltd. operates from the Seychelles. Technical development is led by an independent, high-performance engineering firm based in Germany, ensuring world-class software quality, robust security, and clear legal separation from our operating entity.",
          },
        },
        {
          "@type": "Question",
          name: "How can I buy SOL for trading?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Rust Rocket integrates an optional on-ramp powered by MoonPay (geo-gated). It lets users purchase SOL directly to their self-custody wallets.",
          },
        },
        {
          "@type": "Question",
          name: "What are the current performance metrics?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Latest live metrics: p50 ≈ 700 ms, p95 ≈ 1.3 s, same-block ≥ 75 %. Metrics are updated every minute over a rolling 60-minute window and available as CSV or JSON export on the Speed page.",
          },
        },
        {
          "@type": "Question",
          name: "How to Integrate with Prediction Markets?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Rust Rocket integrates with Jupiter Prediction Markets, which connects to Kalshi for event-based trading. You can trade on prediction markets directly through Telegram by selecting Jupiter pools in your DEX preferences. This enables betting on events, elections, and market outcomes using Solana's low-latency infrastructure. Visit our DEX Pools page to see live prediction market data and integration details.",
          },
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": "https://rustrocket.io/#webpage",
      url: "https://rustrocket.io",
      name: "Rust Rocket — Solana Trading Bot for Telegram",
      description:
        "Trade Solana memecoins from Telegram with a non-custodial bot. High-speed routing with measured performance and same-block rates.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://rustrocket.io/#website",
      },
      about: {
        "@id": "https://rustrocket.io/#organization",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://rustrocket.io/#website",
      url: "https://rustrocket.io",
      name: "Rust Rocket",
      description: "Non-custodial Solana trading bot for Telegram",
      publisher: {
        "@id": "https://rustrocket.io/#organization",
      },
      inLanguage: "en-US",
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="msapplication-TileColor" content="#D4AF37" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <link rel="canonical" href="https://rustrocket.io" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/logo-gold.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/mark@2x.png" />
        <link rel="apple-touch-icon" sizes="512x512" href="/mark@2x.png" />
        <link rel="apple-touch-icon" sizes="1024x1024" href="/mark@4x.png" />

        {/* Google Analytics */}
        {config.gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${config.gaId}`}
              strategy="afterInteractive"
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${config.gaId}', {
                    page_title: document.title,
                    page_location: window.location.href,
                    custom_map: { app_env: '${config.appEnv}' }
                  });
                `,
              }}
            />
          </>
        )}

        {/* JSON-LD structured data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={`font-sans antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-gold-text focus:text-background focus:rounded-md focus:ring-2 focus:ring-gold-text focus:ring-offset-2"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
