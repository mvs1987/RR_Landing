import { type NextRequest, NextResponse } from "next/server"
import { withRateLimit } from "@/lib/rate-limit"
import { validateExportQuery } from "@/lib/validation"
import { config } from "@/lib/config"
import { trackDownload } from "@/lib/analytics"

interface MetricsData {
  timestamp: string
  p50_latency_ms: number
  p95_latency_ms: number
  same_block_fill_rate: number
  sample_size: number
}

export const GET = withRateLimit(async (request: NextRequest) => {
  // Validate query parameters
  const { searchParams } = new URL(request.url)
  const queryParams = {
    format: searchParams.get("format") || "json",
    startDate: searchParams.get("startDate"),
    endDate: searchParams.get("endDate")
  }

  try {
    validateExportQuery(queryParams)
  } catch (error) {
    return NextResponse.json({
      error: "Invalid query parameters",
      details: error instanceof Error ? error.message : "Unknown validation error"
    }, { status: 400 })
  }

  const { format } = queryParams

  // Use real data if available, otherwise deterministic stub
  const useStub = !config.metrics.url || process.env.NODE_ENV !== 'production'

  let metricsData: MetricsData[]

  if (useStub) {
    // Generate deterministic historical data based on current time
    const now = new Date()
    const hourOfDay = now.getHours()
    const dayOfWeek = now.getDay()

    metricsData = Array.from({ length: 24 }, (_, i) => {
      const timestamp = new Date(now.getTime() - (23 - i) * 60 * 60 * 1000)
      const hourOffset = timestamp.getHours()
      const dayOffset = timestamp.getDay()

      return {
        timestamp: timestamp.toISOString(),
        p50_latency_ms: 700 + (hourOffset * 5) + (dayOffset * 10),
        p95_latency_ms: 1100 + (hourOffset * 8) + (dayOffset * 15),
        same_block_fill_rate: 75 + (hourOffset * 0.5) + (dayOffset * 2),
        sample_size: 80 + (hourOffset * 2) + (dayOffset * 5),
      }
    })
  } else {
    // Real data fetching
    try {
      const response = await fetch(`${config.metrics.url}/export?format=json`, {
        headers: {
          'Authorization': `Bearer ${config.metrics.apiKey}`,
          'Content-Type': 'application/json',
          'User-Agent': 'RustRocket/1.0'
        },
        cache: 'no-store'
      })

      if (!response.ok) {
        throw new Error(`Export API responded with ${response.status}`)
      }

      const data = await response.json()
      metricsData = data.data || []
    } catch (error) {
      console.error('Export API error:', error)
      return NextResponse.json({
        error: "Export service temporarily unavailable"
      }, { status: 503 })
    }
  }

  if (format === "csv") {
    // Convert to CSV
    const headers = ["timestamp", "p50_latency_ms", "p95_latency_ms", "same_block_fill_rate", "sample_size"]
    const csvRows = [
      headers.join(","),
      ...metricsData.map((row: MetricsData) => headers.map((header) => row[header as keyof MetricsData]).join(",")),
    ]
    const csv = csvRows.join("\n")

    // Track download event (server-side tracking)
    if (typeof window === 'undefined') {
      // Server-side: We'll need to implement server-side analytics
      // For now, just log the event
      console.log('Metrics export downloaded:', { format: 'csv', count: metricsData.length })
    }

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": 'attachment; filename="rust-rocket-metrics.csv"',
      },
    })
  }

  // Track JSON download
  if (typeof window === 'undefined') {
    console.log('Metrics export downloaded:', { format: 'json', count: metricsData.length })
  }

  // Return JSON
  return NextResponse.json({
    dataset: "Rust Rocket Speed Metrics",
    license: "CC BY 4.0",
    generated_at: new Date().toISOString(),
    data: metricsData,
  })
}, { windowMs: 300_000, max: 10 }) // 10 requests per 5 minutes for exports
