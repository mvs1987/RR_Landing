import { NextRequest, NextResponse } from "next/server"
import { headers } from "next/headers"
import { withRateLimit } from "@/lib/rate-limit"
import { validateMetricsQuery } from "@/lib/validation"
import { config } from "@/lib/config"

export const GET = withRateLimit(async (request: NextRequest) => {
  // Validate query parameters
  const { searchParams } = new URL(request.url)
  const queryParams = {
    window: searchParams.get('window') || '60min',
    format: searchParams.get('format') || 'json'
  }

  try {
    validateMetricsQuery(queryParams)
  } catch (error) {
    return NextResponse.json({
      error: "Invalid query parameters",
      details: error instanceof Error ? error.message : "Unknown validation error"
    }, { status: 400 })
  }

  // Add cache headers for better performance
  const headersList = await headers()
  const userAgent = headersList.get("user-agent") || ""

  // Cache for 60 seconds (matches refresh interval)
  const responseHeaders = {
    "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
    "CDN-Cache-Control": "max-age=60",
    "Vercel-CDN-Cache-Control": "max-age=60",
  }

  // Don't cache for bots/crawlers to ensure fresh data
  if (userAgent.includes("bot") || userAgent.includes("crawler")) {
    responseHeaders["Cache-Control"] = "no-cache"
  }

  const now = Date.now()

  // Use real data if available, otherwise deterministic stub
  const useStub = !config.metrics.url || process.env.NODE_ENV !== 'production'

  if (useStub) {
    // Deterministic stub based on time window (not random)
    const hourOfDay = new Date(now).getHours()
    const dayOfWeek = new Date(now).getDay()

    // Deterministic sample size based on time
    const sampleSize = 80 + (hourOfDay * 2) + (dayOfWeek * 5) // 80-180 range

    // If sample size < 50, return insufficient sample
    if (sampleSize < 50) {
      return NextResponse.json({
        p50: null,
        p95: null,
        sameBlockRate: null,
        sampleSize,
        window: "60min",
        timestamp: now,
        status: "insufficient_sample",
      }, { headers: responseHeaders })
    }

    // Deterministic metrics based on time
    const baseP50 = 700 + (hourOfDay * 5) + (dayOfWeek * 10)
    const baseP95 = baseP50 + 400 + (hourOfDay * 8)
    const baseSameBlockRate = 75 + (hourOfDay * 0.5) + (dayOfWeek * 2)

    return NextResponse.json({
      p50: baseP50,
      p95: baseP95,
      sameBlockRate: Math.min(95, baseSameBlockRate),
      sampleSize,
      window: "60min",
      timestamp: now,
      status: "ok",
      targets: {
        p50: 750,
        p95: 1300,
        sameBlockRate: 75,
      },
    }, { headers: responseHeaders })
  }

  // Real data fetching
  try {
    const response = await fetch(`${config.metrics.url}/summary`, {
      headers: {
        'Authorization': `Bearer ${config.metrics.apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'RustRocket/1.0'
      },
      cache: 'no-store'
    })

    if (!response.ok) {
      throw new Error(`Metrics API responded with ${response.status}`)
    }

    const data = await response.json()

    return NextResponse.json(data, { headers: responseHeaders })
  } catch (error) {
    console.error('Metrics API error:', error)

    // Fallback to stub data on API failure
    return NextResponse.json({
      p50: null,
      p95: null,
      sameBlockRate: null,
      sampleSize: 0,
      window: "60min",
      timestamp: now,
      status: "insufficient_sample",
      error: "Metrics service temporarily unavailable"
    }, {
      status: 503,
      headers: responseHeaders
    })
  }
}, { windowMs: 60_000, max: 100 })
