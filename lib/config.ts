export const config = {
  appEnv: process.env.NEXT_PUBLIC_APP_ENV ?? 'production',
  gaId: process.env.NEXT_PUBLIC_GA_ID,
  metrics: {
    url: process.env.METRICS_ENDPOINT ?? process.env.RR_METRICS_URL ?? '',
    apiKey: process.env.METRICS_API_KEY ?? ''
  },
  flags: {
    showCopyMetrics: (process.env.SHOW_COPY_METRICS ?? 'false') === 'true',
    showRelayBadge: (process.env.SHOW_RELAY_BADGE ?? 'true') === 'true',
    onRamp: (process.env.ONRAMP_ENABLED ?? 'false') === 'true',
  },
  public: {
    telegramDeeplink: process.env.NEXT_PUBLIC_TELEGRAM_DEEPLINK ?? '',
  }
} as const

// Type exports for TypeScript
export type Config = typeof config







