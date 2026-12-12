export type AnalyticsEventName =
  | 'calculate_credit'
  | 'calculate_debt'
  | 'calculate_ops_payroll'
  | 'analyze_budget'
  | 'calculate_save_vs_debt'
  | 'calculate_self_benefits'
  | 'calculate_amazon_vs_local'
  | 'click_amazon_affiliate_search'
  | 'export_pdf'
  | 'share_whatsapp'
  | 'open_lsc'
  | 'read_blog_post'

export type AnalyticsEventParams = Record<string, string | number | boolean>

export type CookiePreference = 'essential' | 'all'

export const COOKIE_PREF_KEY = 'slp-cookie-preference'

interface AnonymousMetricsStore {
  counts: Partial<Record<AnalyticsEventName, number>>
  lastUpdated: string
}

const METRICS_STORAGE_KEY = 'slp-anonymous-metrics'

declare global {
  interface Window {
    gtag?: {
      (
        command: 'event',
        eventName: string,
        params?: AnalyticsEventParams,
      ): void
      (
        command: 'consent',
        action: 'default' | 'update',
        params: Record<string, 'granted' | 'denied'>,
      ): void
    }
    dataLayer?: Array<unknown>
  }
}

/**
 * Lee la preferencia de cookies guardada en el navegador.
 * Retorna `null` si la persona aún no ha guardado una elección explícita.
 */
function readSavedCookiePreference(): CookiePreference | null {
  if (typeof window === 'undefined') return null
  try {
    const saved = window.localStorage.getItem(COOKIE_PREF_KEY)
    if (saved === 'essential' || saved === 'all') {
      return saved
    }
    return null
  } catch {
    return null
  }
}

export function loadCookiePreference(): CookiePreference {
  return readSavedCookiePreference() === 'all' ? 'all' : 'essential'
}

export function syncAnalyticsConsent(preference?: CookiePreference): void {
  if (typeof window === 'undefined') return
  const resolved = preference ?? readSavedCookiePreference()
  if (!resolved || typeof window.gtag !== 'function') return

  const state = resolved === 'all' ? 'granted' : 'denied'
  window.gtag('consent', 'update', {
    analytics_storage: state,
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  })
}

export function saveCookiePreference(nextPref: CookiePreference): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COOKIE_PREF_KEY, nextPref)
    } catch {
      // Ignorar errores de almacenamiento en navegadores restringidos
    }
  }
  syncAnalyticsConsent(nextPref)
}

function recordLocalAggregate(eventName: AnalyticsEventName): void {
  if (typeof window === 'undefined') return
  try {
    const raw = window.localStorage.getItem(METRICS_STORAGE_KEY)
    const parsed: AnonymousMetricsStore = raw
      ? (JSON.parse(raw) as AnonymousMetricsStore)
      : { counts: {}, lastUpdated: new Date().toISOString() }

    const currentCount = parsed.counts?.[eventName] ?? 0
    const nextStore: AnonymousMetricsStore = {
      counts: {
        ...(parsed.counts ?? {}),
        [eventName]: currentCount + 1,
      },
      lastUpdated: new Date().toISOString(),
    }

    window.localStorage.setItem(METRICS_STORAGE_KEY, JSON.stringify(nextStore))
  } catch {
    // Ignorar errores de almacenamiento en navegadores restringidos
  }
}

/**
 * Registra eventos de producto de forma anónima y respetuosa con la privacidad:
 * envía a window.gtag / window.dataLayer si están disponibles (salvo que la
 * persona haya elegido explícitamente solo almacenamiento esencial) y guarda
 * conteos agregados locales sin cookies invasivas ni datos personales.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: AnalyticsEventParams,
): void {
  if (typeof window === 'undefined') return

  recordLocalAggregate(eventName)

  if (readSavedCookiePreference() === 'essential') {
    return
  }

  const safeParams: AnalyticsEventParams = {
    ...(params ?? {}),
    non_interaction: false,
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, safeParams)
    return
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...safeParams,
    })
  }
}

export function getAnonymousMetrics(): AnonymousMetricsStore | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(METRICS_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as AnonymousMetricsStore) : null
  } catch {
    return null
  }
}
