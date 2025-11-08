import Header from "@/components/header"
import { Footer } from "@/components/footer"
import { DexPoolTable, DexPool } from "@/components/dex-pool-table"
import { TrendingUp, Volume2, Clock, ExternalLink, Database, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import Script from "next/script"

export const metadata = {
  title: "DEX Pools & Liquidity | Rust Rocket",
  description: "Live DEX pool data for Solana meme coin trading. Track Raydium, Meteora DLMM, and HumidiFi dark pools with real-time volume, TVL, and performance metrics for optimal DeFi liquidity and yield farming.",
  keywords: [
    "solana dex pools",
    "meme coin liquidity",
    "Jupiter prediction markets",
    "HumidiFi dark pools",
    "raydium volume",
    "meteora dlmm",
    "solana liquidity pools",
    "dex trading data",
    "pool performance",
    "solana defi",
    "liquidity mining",
    "solana dex trading",
    "meme coin pools",
    "dark pool liquidity",
    "dlmm pools",
    "concentrated liquidity",
    "amm dex",
    "solana meme coins",
    "defi liquidity",
    "yield farming solana",
    "solana trading pools"
  ],
}

const dexPoolsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://rustrocket.io/dex-pools#webpage",
      "name": "DEX Pools & Liquidity - Rust Rocket",
      "description": "Real-time DEX pool data and liquidity metrics for Solana trading optimization",
      "url": "https://rustrocket.io/dex-pools",
      "isPartOf": {
        "@type": "WebSite",
        "name": "Rust Rocket",
        "url": "https://rustrocket.io"
      },
      "mainEntity": {
        "@type": "ItemList",
        "name": "Supported DEX Pools",
        "numberOfItems": 4,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "Thing",
              "name": "Raydium",
              "description": "Leading Solana DEX with $500M+ daily volume",
              "url": "https://raydium.io"
            }
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@type": "Thing",
              "name": "Meteora DLMM",
              "description": "Dynamic liquidity market maker for optimal pricing",
              "url": "https://meteora.ag"
            }
          },
          {
            "@type": "ListItem",
            "position": 3,
            "item": {
              "@type": "Thing",
              "name": "Jupiter Prediction Markets",
              "description": "Prediction markets integration with Kalshi for event-based trading",
              "url": "https://jup.ag"
            }
          },
          {
            "@type": "ListItem",
            "position": 4,
            "item": {
              "@type": "Thing",
              "name": "HumidiFi Dark Pools",
              "description": "Private liquidity pools for institutional trading",
              "url": "https://humidifi.com"
            }
          }
        ]
      }
    },
    {
      "@type": "LiquidityPool",
      "@id": "https://rustrocket.io/dex-pools#liquidity-pool",
      "name": "Solana DEX Liquidity Pools",
      "description": "Aggregated liquidity pools across Raydium, Meteora DLMM, Jupiter Prediction Markets, and HumidiFi",
      "url": "https://rustrocket.io/dex-pools",
      "asset": {
        "@type": "Cryptocurrency",
        "name": "Solana",
        "tickerSymbol": "SOL"
      },
      "totalValueLocked": {
        "@type": "MonetaryAmount",
        "currency": "USD",
        "value": "130000000"
      },
      "volume24h": {
        "@type": "MonetaryAmount",
        "currency": "USD",
        "value": "475000000"
      }
    }
  ]
}

// Mock data for DEX pools - in production, this would come from an API
const dexPoolData: DexPool[] = [
  {
    id: "raydium-sol-usdc",
    name: "Raydium",
    pair: "SOL/USDC",
    volume24h: "$200M+",
    volumeChange: 12.5,
    tvl: "$50M",
    address: "58oQChx4yWmvKdwLLZzBi4ChoCc2fqCUWBkwU2nsLWns",
    description: "Leading AMM with concentrated liquidity and dynamic fees",
    color: "#7C3AED",
    url: "https://raydium.io",
    status: "active",
    fees: "0.25%"
  },
  {
    id: "meteora-dlmm",
    name: "Meteora",
    pair: "DLMM MEME/SOL",
    volume24h: "$150M+",
    volumeChange: 8.3,
    tvl: "$35M",
    address: "8x8x8x8x8x8x8x8x8x8x8x8x8x8x8x8x8x8x8x8x8x8x8",
    description: "Dynamic liquidity market maker with anti-sniper protection",
    color: "#EF4444",
    url: "https://meteora.ag",
    status: "active",
    fees: "0.15%"
  },
  {
    id: "jupiter-prediction",
    name: "Jupiter",
    pair: "Prediction Markets",
    volume24h: "$50M+",
    volumeChange: 15.2,
    tvl: "$20M",
    address: "JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4",
    description: "Prediction markets integration with Kalshi, enabling event-based trading on Solana",
    color: "#10B981",
    url: "https://jup.ag",
    status: "active",
    fees: "0.3%"
  },
  {
    id: "humidifi-dark",
    name: "HumidiFi",
    pair: "Dark Pool",
    volume24h: "$75M+",
    volumeChange: -2.1,
    tvl: "$25M",
    address: "9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9",
    description: "Private liquidity pools for institutional-grade trading",
    color: "#0F172A",
    url: "https://humidifi.com",
    status: "active",
    fees: "0.1%"
  }
]

export default function DexPoolsPage() {
  return (
    <div className="min-h-screen">
      <Script
        id="dex-pools-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dexPoolsJsonLd) }}
      />
      <Header />
      <main id="dex-pools" className="py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">DEX Pools & Liquidity</h1>
            <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed">
              Real-time data from top Solana DEXs. Monitor volume, TVL, and performance metrics to optimize your trading strategy across Raydium, Meteora DLMM, Jupiter Prediction Markets, and HumidiFi dark pools.
            </p>
          </div>

          {/* Supported DEXs Overview */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Database className="h-6 w-6 text-gold-text" />
              Supported DEXs
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dexPoolData.map((pool) => (
                <div
                  key={pool.id}
                  className="gradient-border"
                >
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold">{pool.name}</h3>
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: pool.color }}
                      />
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Pair:</span>
                        <span className="font-medium">{pool.pair}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">24h Volume:</span>
                        <span className="font-medium text-green-400">{pool.volume24h}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">TVL:</span>
                        <span className="font-medium">{pool.tvl}</span>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {pool.description}
                    </p>

                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full border-gold-text/20 hover:border-gold-text/40 hover:bg-gold-text/5"
                    >
                      <a
                        href={pool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <ExternalLink className="h-3 w-3" />
                        View on {pool.name}
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Pool Performance Metrics */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Activity className="h-6 w-6 text-gold-text" />
              Live Performance Metrics
            </h2>

            <DexPoolTable pools={dexPoolData} />
          </section>

          {/* Why DEX Integration Matters */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <TrendingUp className="h-6 w-6 text-gold-text" />
              Why DEX Integration Matters
            </h2>

            <div className="gradient-border">
              <div className="p-6 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Different DEXs offer unique advantages for meme coin trading:
                </p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <Volume2 className="h-5 w-5 text-gold-text flex-shrink-0 mt-0.5" />
                    <span>
                      <span className="text-foreground font-medium">Raydium:</span> Highest liquidity and volume for major pairs like SOL/USDC
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-gold-text flex-shrink-0 mt-0.5" />
                    <span>
                      <span className="text-foreground font-medium">Meteora DLMM:</span> Dynamic fees and anti-sniper protection for fair launches
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Database className="h-5 w-5 text-gold-text flex-shrink-0 mt-0.5" />
                    <span>
                      <span className="text-foreground font-medium">Jupiter Prediction Markets:</span> Event-based trading integration with Kalshi for prediction market opportunities
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Database className="h-5 w-5 text-gold-text flex-shrink-0 mt-0.5" />
                    <span>
                      <span className="text-foreground font-medium">HumidiFi:</span> Dark pools for institutional trading with reduced slippage
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <div className="text-center">
            <div className="gradient-border">
              <div className="p-8 bg-gold-text/5">
                <h3 className="text-xl font-bold mb-3">Ready to Trade on These DEXs?</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  Connect your wallet and start trading with Rust Rocket's high-speed execution across all supported DEXs.
                </p>
                <Button
                  className="bg-gold-text hover:bg-gold-text/90 text-black font-medium px-8 py-3"
                >
                  Start Trading
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
