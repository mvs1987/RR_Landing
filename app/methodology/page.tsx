import Header from "@/components/header"
import { Footer } from "@/components/footer"
import { Clock, Target, TrendingUp, Database, Activity, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import Script from "next/script"

export const metadata = {
  title: "Metrics Methodology | Rust Rocket",
  description: "How we measure and report execution speed metrics for transparent performance tracking.",
}

const datasetJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  "@id": "https://rustrocket.io/methodology#dataset",
  name: "Rust Rocket Speed Metrics Dataset",
  description:
    "Real-time execution speed metrics for Solana trading bot performance tracking, including p50/p95 latency and same-block fill rates.",
  creator: {
    "@type": "Organization",
    name: "Rust Rocket",
    url: "https://rustrocket.io",
  },
  distribution: [
    {
      "@type": "DataDownload",
      encodingFormat: "text/csv",
      contentUrl: "https://rustrocket.io/api/metrics/export?format=csv",
    },
    {
      "@type": "DataDownload",
      encodingFormat: "application/json",
      contentUrl: "https://rustrocket.io/api/metrics/export?format=json",
    },
  ],
  temporalCoverage: "2024-01-01/..",
  spatialCoverage: "Global",
  variableMeasured: [
    {
      "@type": "PropertyValue",
      name: "p50 Latency",
      description: "Median execution time in milliseconds",
      unitText: "milliseconds",
    },
    {
      "@type": "PropertyValue",
      name: "p95 Latency",
      description: "95th percentile execution time in milliseconds",
      unitText: "milliseconds",
    },
    {
      "@type": "PropertyValue",
      name: "Same-Block Fill Rate",
      description: "Percentage of trades confirmed in the same block",
      unitText: "percent",
    },
  ],
  measurementTechnique:
    "Real-time blockchain monitoring with timestamp comparison between order submission and on-chain confirmation",
  license: "https://creativecommons.org/licenses/by/4.0/",
}

export default function MethodologyPage() {
  return (
    <div className="min-h-screen">
      <Script
        id="dataset-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }}
      />
      <Header />
      <main id="methodology" className="py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Metrics Methodology</h1>
          <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed">
            Transparent measurement of execution speed. Here's how we collect, calculate, and report our live
            performance metrics — proof, not promises.
          </p>

          {/* What We Measure */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Target className="h-6 w-6 text-gold-text" />
              What We Measure
            </h2>

            <div className="space-y-6">
              <div className="gradient-border">
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold">p50 Latency (Median)</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    The 50th percentile of execution time — half of all trades execute faster than this value.
                    Represents typical network performance under normal load.
                  </p>
                  <div className="pt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                      <span className="text-foreground font-medium">Target:</span> ≤ 750 ms
                    </p>
                  </div>
                </div>
              </div>

              <div className="gradient-border">
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold">p95 Latency (95th Percentile)</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    95% of trades execute faster than this value. Captures performance during congestion or high-load
                    periods.
                  </p>
                  <div className="pt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                      <span className="text-foreground font-medium">Target:</span> ≤ 1.3 s
                    </p>
                  </div>
                </div>
              </div>

              <div className="gradient-border">
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold">Same-Block Fill Rate</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Percentage of executed trades confirmed in the same Solana block as submission. Indicates
                    consistency and reduced slippage risk.
                  </p>
                  <div className="pt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                      <span className="text-foreground font-medium">Target:</span> ≥ 75%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How We Measure */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Activity className="h-6 w-6 text-gold-text" />
              How We Measure
            </h2>

            <div className="space-y-6">
              <div className="gradient-border">
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold-text/10 flex items-center justify-center text-gold-text font-bold text-sm">
                      1
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">Order Submission Timestamp</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        We record the exact moment a user confirms a trade in Telegram (t₀).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold-text/10 flex items-center justify-center text-gold-text font-bold text-sm">
                      2
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">Transaction Routing</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                        The transaction is routed through our low-latency relay network to Solana validators. We
                        co-locate gateways in multiple metros and route to the nearest low-latency path. There is no
                        primary hub.
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        <span className="text-foreground font-medium">Relay routing:</span> We use specialized relay
                        services (e.g., bloXroute, Jito) to submit transactions directly to block producers, bypassing
                        public RPC endpoints. This reduces network hops and improves execution consistency.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold-text/10 flex items-center justify-center text-gold-text font-bold text-sm">
                      3
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">Blockchain Confirmation</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        We monitor the Solana blockchain for transaction confirmation and record the block number and
                        timestamp (t₁).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold-text/10 flex items-center justify-center text-gold-text font-bold text-sm">
                      4
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">Latency Calculation</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Execution latency = t₁ - t₀. We aggregate these measurements across all trades in the
                        measurement window.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Data Collection */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Database className="h-6 w-6 text-gold-text" />
              Data Collection & Reporting
            </h2>

            <div className="gradient-border">
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-bold mb-2">Measurement Window</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Rolling 60-minute window, updated every minute — gives near-real-time visibility while smoothing
                    variance.
                  </p>
                </div>

                <div className="pt-4 border-t border-border">
                  <h3 className="font-bold mb-2">Sample Size</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    We display the number of trades (N) in each calculation. Larger samples increase confidence; small N
                    (&lt; 50) are hidden to avoid noise.
                  </p>
                </div>

                <div className="pt-4 border-t border-border">
                  <h3 className="font-bold mb-2">Insufficient Sample Rule</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    If N &lt; 50 within the window, the metric shows "—" to prevent misleading statistics.
                  </p>
                </div>

                <div className="pt-4 border-t border-border">
                  <h3 className="font-bold mb-2">Exclusions</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Failed or user-cancelled transactions and internal test orders are excluded from calculations.
                  </p>
                </div>

                <div className="pt-4 border-t border-border">
                  <h3 className="font-bold mb-3">Status Indicators</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 px-3 font-medium text-foreground">Color</th>
                          <th className="text-left py-2 px-3 font-medium text-foreground">Meaning</th>
                        </tr>
                      </thead>
                      <tbody className="text-muted-foreground">
                        <tr className="border-b border-border/50">
                          <td className="py-3 px-3 flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                            Green
                          </td>
                          <td className="py-3 px-3">Meeting or exceeding target</td>
                        </tr>
                        <tr className="border-b border-border/50">
                          <td className="py-3 px-3 flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                            Amber
                          </td>
                          <td className="py-3 px-3">Within acceptable range</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3 flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            Red
                          </td>
                          <td className="py-3 px-3">Below target (requires attention)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Why This Matters */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <TrendingUp className="h-6 w-6 text-gold-text" />
              Why This Matters
            </h2>

            <div className="gradient-border">
              <div className="p-6 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  In memecoin trading, milliseconds matter. Faster execution means:
                </p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-gold-text flex-shrink-0 mt-0.5" />
                    <span>
                      <span className="text-foreground font-medium">Reduced slippage:</span> Your trade executes closer
                      to the price you saw
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-gold-text flex-shrink-0 mt-0.5" />
                    <span>
                      <span className="text-foreground font-medium">Better entry/exit:</span> Capture opportunities
                      before they disappear
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-gold-text flex-shrink-0 mt-0.5" />
                    <span>
                      <span className="text-foreground font-medium">Competitive advantage:</span> Execute faster than
                      traders using slower bots
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Data Export */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Download className="h-6 w-6 text-gold-text" />
              Data Export
            </h2>

            <div className="gradient-border">
              <div className="p-6 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Download our raw metrics data for independent analysis and verification. All data is provided under a
                  Creative Commons Attribution 4.0 license.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button
                    asChild
                    variant="outline"
                    className="border-gold-text/20 hover:border-gold-text/40 hover:bg-gold-text/5 bg-transparent"
                  >
                    <a
                      href="/api/metrics/export?format=csv"
                      download="rust-rocket-metrics.csv"
                      className="flex items-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Download CSV
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="border-gold-text/20 hover:border-gold-text/40 hover:bg-gold-text/5 bg-transparent"
                  >
                    <a
                      href="/api/metrics/export?format=json"
                      download="rust-rocket-metrics.json"
                      className="flex items-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Download JSON
                    </a>
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground pt-2">
                  Dataset includes timestamp, p50/p95 latency, same-block fill rate, and sample size for each
                  measurement window.
                </p>
              </div>
            </div>
          </section>

          {/* Relay Routing Disclosure */}
          <div className="gradient-border">
            <div className="p-6 bg-gold-text/5">
              <h3 className="font-bold mb-3">Relay Routing Disclosure</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                To minimize end-to-end time, we submit over low-latency relay paths (e.g. bloXroute Elite, Jito
                FastPath) in addition to standard RPC. There is no performance guarantee — metrics represent best-effort
                execution based on network conditions and user settings.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
