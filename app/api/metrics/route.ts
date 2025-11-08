import { NextResponse } from "next/server"

export const runtime = "edge"
export const dynamic = "force-dynamic"

// Simulated live metrics - in production, this would fetch from your actual metrics database
function generateLiveMetrics() {
  // Add some realistic variance to the metrics
  const baseP50 = 847
  const baseP95 = 1423
  const baseFillRate = 78.5

  const p50Variance = Math.random() * 100 - 50 // ±50ms
  const p95Variance = Math.random() * 200 - 100 // ±100ms
  const fillRateVariance = Math.random() * 4 - 2 // ±2%

  return {
    p50: Math.round(baseP50 + p50Variance),
    p95: Math.round(baseP95 + p95Variance),
    fillRate: Number((baseFillRate + fillRateVariance).toFixed(1)),
    window: "last 60 minutes",
    sampleSize: Math.floor(1200 + Math.random() * 100), // 1200-1300 trades
    timestamp: new Date().toISOString(),
    targets: {
      p50: 900,
      p95: 1500,
      fillRate: 70,
    },
  }
}

export async function GET() {
  try {
    const metrics = generateLiveMetrics()

    return NextResponse.json(metrics, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30",
      },
    })
  } catch (error) {
    console.error("[v0] Error generating metrics:", error)
    return NextResponse.json({ error: "Failed to fetch metrics" }, { status: 500 })
  }
}
