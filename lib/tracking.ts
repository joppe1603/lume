'use client'

export type ConsentState = {
  necessary: true
  analytics: boolean
  referralChannels?: boolean
  marketing: boolean
  fingerprinting: boolean
  version: string
  updatedAt: string
}

export type TrackingEvent = {
  event_name: string
  page_url?: string
  page_path?: string
  referrer?: string
  properties?: Record<string, unknown>
}

const CONSENT_KEY = 'mauyi-cookie-consent'
const ANON_KEY = 'mauyi-anonymous-id'
const SESSION_KEY = 'mauyi-session-id'
const SESSION_STARTED_KEY = 'mauyi-session-started'
const ATTRIBUTION_KEY = 'mauyi-attribution'
const CONSENT_VERSION = '2026-12-15-basic'

function createId(prefix: string) {
  const cryptoObj = globalThis.crypto
  const id = cryptoObj?.randomUUID
    ? cryptoObj.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
  return `${prefix}_${id}`
}

function readStorage(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage may be blocked in private browsing or strict privacy modes.
  }
}

export function defaultConsent(): ConsentState {
  return {
    necessary: true,
    analytics: false,
    marketing: false,
    fingerprinting: false,
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
  }
}

export function fullConsent(): ConsentState {
  return { ...defaultConsent(), analytics: true, referralChannels: true }
}

function localChoice(): ConsentState | null {
  const raw = readStorage(CONSENT_KEY)
  if (!raw) return null
  try {
    const saved = JSON.parse(raw) as ConsentState
    const age = Date.now() - Date.parse(saved.updatedAt)
    if (
      saved.version !== CONSENT_VERSION ||
      typeof saved.analytics !== 'boolean' ||
      !Number.isFinite(age) ||
      age < 0 ||
      age >= 180 * 86400000
    )
      return null
    // Older consent records did not mention search referrals. Keep their original scope.
    return { ...defaultConsent(), analytics: saved.analytics, updatedAt: saved.updatedAt,
      referralChannels: saved.analytics && saved.referralChannels === true }
  } catch {
    return null
  }
}
export function getConsent(): ConsentState {
  return localChoice() || defaultConsent()
}
export function hasStoredConsent() {
  return localChoice() !== null
}
export function clearOptionalStorage() {
  try {
    for (const key of [ANON_KEY, ATTRIBUTION_KEY]) localStorage.removeItem(key)
    for (const key of Object.keys(sessionStorage)) {
      if (
        key === SESSION_KEY ||
        key === 'mauyi-entry-via' ||
        key.startsWith(SESSION_STARTED_KEY) ||
        key.startsWith('ma-flow-')
      )
        sessionStorage.removeItem(key)
    }
  } catch {}
}
export function setConsent(consent: ConsentState) {
  const clean = consent.analytics
    ? { ...fullConsent(), referralChannels: consent.referralChannels === true }
    : defaultConsent()
  writeStorage(CONSENT_KEY, JSON.stringify(clean))
  if (!clean.analytics) clearOptionalStorage()
  window.dispatchEvent(new CustomEvent('mauyi:consent-updated', { detail: clean }))
}

export function getAnonymousId() {
  const stored = readStorage(ANON_KEY)
  if (stored) return stored

  const anonymousId = createId('anon')
  writeStorage(ANON_KEY, anonymousId)
  return anonymousId
}

export function getSessionId() {
  try {
    const stored = sessionStorage.getItem(SESSION_KEY)
    if (stored) return stored

    const sessionId = createId('sess')
    sessionStorage.setItem(SESSION_KEY, sessionId)
    return sessionId
  } catch {
    return createId('sess')
  }
}

export function getDeviceContext() {
  const nav = window.navigator
  return {
    userAgent: nav.userAgent,
    language: nav.language,
    languages: nav.languages,
    platform: nav.platform,
    cookieEnabled: nav.cookieEnabled,
    hardwareConcurrency: nav.hardwareConcurrency,
    deviceMemory:
      'deviceMemory' in nav ? (nav as Navigator & { deviceMemory?: number }).deviceMemory : undefined,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    screen: `${window.screen.width}x${window.screen.height}`,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    colorDepth: window.screen.colorDepth,
    pixelRatio: window.devicePixelRatio,
  }
}

export function privatePage(path: string) {
  return /^\/(?:herroepen|jelly\/afmelden|orders|order-confirmed|thanks|checkout|kassa|unsubscribe|admin)(?:\/|$)/.test(
    path,
  )
}

function pageWithoutHash() {
  return location.origin + location.pathname + location.search
}

export function getAttributionContext() {
  const current = typeof window !== 'undefined' ? new URL(window.location.href) : null
  const query = current?.searchParams
  const stored = readStorage(ATTRIBUTION_KEY)
  let parsedStored: Record<string, unknown> | null = null
  try {
    parsedStored = stored ? (JSON.parse(stored) as Record<string, unknown>) : null
  } catch {
    parsedStored = null
  }

  const clickIds = {
    gclid: query?.get('gclid') ?? undefined,
    fbclid: query?.get('fbclid') ?? undefined,
    ttclid: query?.get('ttclid') ?? undefined,
    msclkid: query?.get('msclkid') ?? undefined,
  }
  const utm = {
    source: query?.get('utm_source') ?? undefined,
    medium: query?.get('utm_medium') ?? undefined,
    campaign: query?.get('utm_campaign') ?? undefined,
    content: query?.get('utm_content') ?? undefined,
    term: query?.get('utm_term') ?? undefined,
  }
  const hasNewAttribution = Object.values({ ...clickIds, ...utm }).some(Boolean)

  if (!hasNewAttribution && parsedStored) return parsedStored

  const attribution = {
    firstLandingPage: parsedStored?.firstLandingPage ?? pageWithoutHash(),
    firstReferrer: parsedStored?.firstReferrer ?? document.referrer ?? '',
    latestLandingPage: pageWithoutHash(),
    latestReferrer: document.referrer ?? '',
    utm,
    clickIds,
    capturedAt: new Date().toISOString(),
  }

  writeStorage(ATTRIBUTION_KEY, JSON.stringify(attribution))
  return attribution
}

async function sha256(value: string) {
  const encoded = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', encoded)
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

function getCanvasSignal() {
  try {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    canvas.width = 240
    canvas.height = 60
    ctx.textBaseline = 'top'
    ctx.font = '16px Arial'
    ctx.fillStyle = '#C9A96E'
    ctx.fillRect(8, 8, 80, 24)
    ctx.fillStyle = '#1A1A1A'
    ctx.fillText('MAUYI device signal', 12, 12)
    return canvas.toDataURL()
  } catch {
    return null
  }
}

function getWebglSignal() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl')
    if (!gl) return null
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
    if (!debugInfo) return null
    return {
      vendor: gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL),
      renderer: gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL),
    }
  } catch {
    return null
  }
}

export async function buildFingerprint() {
  const components = {
    ...getDeviceContext(),
    canvas: getCanvasSignal(),
    webgl: getWebglSignal(),
    touchPoints: navigator.maxTouchPoints,
    doNotTrack: navigator.doNotTrack,
  }
  const componentsJson = JSON.stringify(components)
  const componentsHash = await sha256(componentsJson)

  return {
    visitorId: `fp_${componentsHash.slice(0, 32)}`,
    componentsHash,
    confidence: 0.72,
    components,
  }
}

// Limit requests if the optional event store is temporarily unavailable.
let retryEventsAfter = 0

// First-sale pilot only counts selected aggregate steps in WooCommerce.
// Keep compatibility with older storefront components without sending beacons.
export async function trackEvent(_event: TrackingEvent) {}
export async function syncConsent(_consent: ConsentState) {}
export function markSessionStarted() {
  try {
    const sessionId = getSessionId()
    const key = `${SESSION_STARTED_KEY}:${sessionId}`
    if (sessionStorage.getItem(key)) return false
    sessionStorage.setItem(key, '1')
    return true
  } catch {
    return true
  }
}
