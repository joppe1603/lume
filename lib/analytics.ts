'use client'

import { trackEvent } from '@/lib/tracking'

/** GA4 measurement id, set in Vercel as NEXT_PUBLIC_GA_MEASUREMENT_ID (G-XXXXXXX). */
export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? ''

const VIA_KEY = 'mauyi-entry-via'

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window { gtag?: Gtag; dataLayer?: unknown[] }
}

/**
 * The first `?via=` tag seen in this browser session. An ad click on
 * `/?via=meta-textuur` keeps that tag after the visitor moves on to the
 * product page, where internal links add their own `?via=` placement.
 */
export function entryVia(): string | null {
  try {
    const stored = sessionStorage.getItem(VIA_KEY)
    if (stored) return stored
    const fromUrl = new URLSearchParams(location.search).get('via')
    const clean = fromUrl ? fromUrl.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60) : ''
    if (clean) sessionStorage.setItem(VIA_KEY, clean)
    return clean || null
  } catch {
    return null
  }
}

/** Sends a GA4 event when GA is loaded (only after analytics consent) and mirrors it to the own tracking pipeline. */
export function gaEvent(name: string, params: Record<string, string | number | boolean | undefined> = {}) {
  try { window.gtag?.('event', name, params) } catch { /* never break the page */ }
  void trackEvent({ event_name: name, properties: params })
}
