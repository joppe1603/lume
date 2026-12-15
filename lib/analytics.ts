'use client'

import { getConsent, trackEvent } from '@/lib/tracking'
import { allowedEntry } from './entry-sources'

/** GA4 measurement id, set in Vercel as NEXT_PUBLIC_GA_MEASUREMENT_ID (G-XXXXXXX). */
export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? ''

const VIA_KEY = 'mauyi-entry-via'

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window {
    gtag?: Gtag
    dataLayer?: unknown[]
  }
}

/**
 * The first `?via=` tag seen in this browser session. An ad click on
 * `/?via=meta-textuur` keeps that tag after the visitor moves on to the
 * product page, where internal links add their own `?via=` placement.
 */
export function entryVia(): string | null {
  if (typeof window === 'undefined' || !getConsent().analytics) return null
  const params = new URLSearchParams(location.search).getAll('via')
  const tag = params.length === 1 ? params[0].toLowerCase() : null
  const clean = allowedEntry(tag) ? tag : null
  try {
    const stored = sessionStorage.getItem(VIA_KEY)
    if (allowedEntry(stored)) return stored
    // Older tabs may contain unrestricted campaign text. Never pass it to the checkout.
    if (stored !== null) sessionStorage.removeItem(VIA_KEY)
    if (clean) sessionStorage.setItem(VIA_KEY, clean)
  } catch {
    /* The URL still works when storage is disabled. */
  }
  return clean
}

/** Advertising and device-level event collection are off during the first sale. */
export function gaEvent(name: string, params: Record<string, string | number | boolean | undefined> = {}) {
  if (!getConsent().analytics) return
  // No third-party analytics during this pilot.
  void trackEvent({ event_name: name, properties: params })
}
