import { config } from './config'

export const track = (name: string, params: Record<string, any> = {}) => {
  if (typeof window === 'undefined' || !(window as any).gtag) return

  ;(window as any).gtag('event', name, {
    ...params,
    page_location: window.location.href,
    page_title: document.title,
    custom_map: {
      app_env: config.appEnv
    }
  })
}

export const Events = {
  // Conversion Events
  cta_click: 'cta_click',
  form_start: 'form_start',
  form_complete: 'form_complete',
  download: 'download',

  // Engagement Events
  section_view: 'section_view',
  scroll_depth: 'scroll_depth',
  time_on_page: 'time_on_page',

  // Technical Events
  error: 'error',
  performance: 'performance',
  accessibility: 'accessibility'
} as const

export type EventName = keyof typeof Events

// Helper function to track section views
export const trackSectionView = (sectionId: string, sectionName: string) => {
  track(Events.section_view, {
    section_id: sectionId,
    section_name: sectionName,
    event_category: 'engagement'
  })
}

// Helper function to track CTA clicks
export const trackCtaClick = (location: string, label: string, value?: number) => {
  track(Events.cta_click, {
    cta_location: location,
    cta_label: label,
    value: value,
    event_category: 'conversion'
  })
}

// Helper function to track downloads
export const trackDownload = (type: string, format: string, size?: number) => {
  track(Events.download, {
    download_type: type,
    download_format: format,
    file_size: size,
    event_category: 'engagement'
  })
}







