// Simple in-memory rate limiter for API routes
// In production, use Redis or similar for distributed rate limiting

interface RateLimitEntry {
  count: number
  resetTime: number
}

class RateLimiter {
  private limits = new Map<string, RateLimitEntry>()

  async check(req: any, options: { windowMs?: number; max?: number } = {}): Promise<{ success: boolean; remaining: number; resetTime: number }> {
    const { windowMs = 60_000, max = 60 } = options

    // Get client IP from headers (works for both Request and NextRequest)
    const ip = req.headers?.get?.('x-forwarded-for') ||
               req.headers?.get?.('x-real-ip') ||
               req.headers?.['x-forwarded-for'] ||
               req.headers?.['x-real-ip'] ||
               'unknown'

    const now = Date.now()
    const windowStart = Math.floor(now / windowMs) * windowMs
    const key = `${ip}:${windowStart}`

    const entry = this.limits.get(key)

    if (!entry || now > entry.resetTime) {
      // First request or window expired
      this.limits.set(key, {
        count: 1,
        resetTime: windowStart + windowMs
      })

      return { success: true, remaining: max - 1, resetTime: windowStart + windowMs }
    }

    if (entry.count >= max) {
      // Rate limit exceeded
      return { success: false, remaining: 0, resetTime: entry.resetTime }
    }

    // Increment counter
    entry.count++
    this.limits.set(key, entry)

    return {
      success: true,
      remaining: max - entry.count,
      resetTime: entry.resetTime
    }
  }

  // Cleanup old entries periodically (simple cleanup)
  cleanup() {
    const now = Date.now()
    for (const [key, entry] of this.limits.entries()) {
      if (now > entry.resetTime) {
        this.limits.delete(key)
      }
    }
  }
}

// Global rate limiter instance
const rateLimiter = new RateLimiter()

// Cleanup every 5 minutes
setInterval(() => rateLimiter.cleanup(), 5 * 60 * 1000)

export async function rateLimit(
  req: Request,
  options: { windowMs?: number; max?: number } = {}
): Promise<{ success: boolean; remaining: number; resetTime: number }> {
  return rateLimiter.check(req, options)
}

// Edge-compatible rate limiting for API routes
export function withRateLimit<T extends [any, ...any[]]>(
  handler: (...args: T) => Promise<Response>,
  options: { windowMs?: number; max?: number } = {}
) {
  return async (...args: T): Promise<Response> => {
    const [req] = args

    const result = await rateLimit(req, options)

    if (!result.success) {
      return new Response(
        JSON.stringify({
          error: 'Rate limit exceeded',
          remaining: result.remaining,
          resetTime: result.resetTime
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'X-RateLimit-Limit': options.max?.toString() || '60',
            'X-RateLimit-Remaining': result.remaining.toString(),
            'X-RateLimit-Reset': result.resetTime.toString(),
            'Retry-After': Math.ceil((result.resetTime - Date.now()) / 1000).toString()
          }
        }
      )
    }

    return handler(...args)
  }
}
