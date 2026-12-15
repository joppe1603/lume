'use client'

import { getConsent, trackEvent } from '@/lib/tracking'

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
  const tag = new URLSearchParams(location.search).get('via')?.toLowerCase()
  const clean = tag && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(tag) && tag.length <= 60 ? tag : null
  try {
    const stored = sessionStorage.getItem(VIA_KEY)
    if (stored) return stored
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
