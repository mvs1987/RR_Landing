# API Specification

Generated: 2025-10-27T14:52:22.528Z

## Summary

- **Total Endpoints:** 3
- **Methods:** GET (3)
- **Auth Required:** 2
- **Cached:** 2
- **Rate Limited:** 3

## Endpoints

### GET /api/metrics/export

**File:** `api/metrics/export/route.ts`

GET /api/metrics/export - Performance metrics endpoint

**Authentication:** API key authentication
**Rate Limiting:** Rate limiting implemented
**Headers:**
- Content-Type: -Type
- User-Agent: -Agent
- Content-Disposition: -Disposition
**Error Responses:**
- 400: Bad Request - Invalid parameters
- 401: Unauthorized - Authentication required
- 403: Forbidden - Access denied
- 404: Not Found - Resource not found
- 429: Too Many Requests - Rate limit exceeded
- 500: Internal Server Error - Server error

---

### GET /api/metrics

**File:** `api/metrics/route.ts`

GET /api/metrics - Performance metrics endpoint

**Runtime:** edge
**Rate Limiting:** Rate limiting implemented
**Caching:** HTTP caching enabled
**Headers:**
- Cache-Control: public, s-maxage=60, stale-while-revalidate=30
**Error Responses:**
- 400: Bad Request - Invalid parameters
- 401: Unauthorized - Authentication required
- 403: Forbidden - Access denied
- 404: Not Found - Resource not found
- 429: Too Many Requests - Rate limit exceeded
- 500: Internal Server Error - Server error

---

### GET /api/metrics/summary

**File:** `api/metrics/summary/route.ts`

GET /api/metrics/summary - Performance metrics endpoint

**Authentication:** API key authentication
**Rate Limiting:** Rate limiting implemented
**Caching:** HTTP caching enabled
**Headers:**
- Cache-Control: public, s-maxage=60, stale-while-revalidate=120
- Content-Type: -Type
- User-Agent: -Agent
**Error Responses:**
- 400: Bad Request - Invalid parameters
- 401: Unauthorized - Authentication required
- 403: Forbidden - Access denied
- 404: Not Found - Resource not found
- 429: Too Many Requests - Rate limit exceeded
- 500: Internal Server Error - Server error

---

