import { z } from 'zod'

// Metrics export query validation
export const ExportQuerySchema = z.object({
  format: z.enum(['json', 'csv']).default('json'),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
})

// Metrics summary query validation
export const MetricsQuerySchema = z.object({
  window: z.enum(['60min', '24h', '7d']).default('60min'),
  format: z.enum(['json', 'csv']).optional(),
})

// API response schemas
export const MetricsResponseSchema = z.object({
  p50: z.number().nullable(),
  p95: z.number().nullable(),
  sameBlockRate: z.number().nullable(),
  sampleSize: z.number(),
  window: z.string(),
  timestamp: z.number(),
  status: z.enum(['ok', 'insufficient_sample']),
  targets: z.object({
    p50: z.number(),
    p95: z.number(),
    sameBlockRate: z.number(),
  }).optional(),
})

export const MetricsExportResponseSchema = z.object({
  dataset: z.string(),
  license: z.string(),
  generated_at: z.string(),
  data: z.array(z.object({
    timestamp: z.string(),
    p50_latency_ms: z.number(),
    p95_latency_ms: z.number(),
    same_block_fill_rate: z.number(),
    sample_size: z.number(),
  })),
})

// Type exports
export type ExportQuery = z.infer<typeof ExportQuerySchema>
export type MetricsQuery = z.infer<typeof MetricsQuerySchema>
export type MetricsResponse = z.infer<typeof MetricsResponseSchema>
export type MetricsExportResponse = z.infer<typeof MetricsExportResponseSchema>

// Validation helper functions
export function validateExportQuery(input: unknown): ExportQuery {
  return ExportQuerySchema.parse(input)
}

export function validateMetricsQuery(input: unknown): MetricsQuery {
  return MetricsQuerySchema.parse(input)
}

export function validateMetricsResponse(input: unknown): MetricsResponse {
  return MetricsResponseSchema.parse(input)
}

export function validateMetricsExportResponse(input: unknown): MetricsExportResponse {
  return MetricsExportResponseSchema.parse(input)
}







