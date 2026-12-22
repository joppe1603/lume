'use client'

import { entryVia } from './analytics'
import { getConsent, privatePage } from './tracking'

type Stage =
  | 'visit'
  | 'quiz'
  | 'routine'
  | 'product'
  | 'duo'
  | 'trio'
  | 'milk'
  | 'cream'
  | 'both'
  | 'share'
  | 'label'
  | 'save'
  | 'form'
  | 'cart'
  | 'checkout'

// A referral indicates a source, not a particular search surface, ad or order.
// Match exact origins locally. Never keep the URL or pass the label to checkout.
function referralChannel() {
  if (!getConsent().referralChannels || typeof document === 'undefined') return
  try {
    const source = new URL(document.referrer)
    if (source.protocol !== 'https:' || source.port || source.username || source.password) return
    const host = source.hostname.replace(/^www[.]/, '')
    switch (host) {
      case 'google.com':
      case 'google.nl':
      case 'google.be':
      case 'google.de':
      case 'google.co.uk': return 'ref-google'
      case 'bing.com': return 'ref-bing'
      case 'duckduckgo.com': return 'ref-ddg'
      case 'chatgpt.com':
      case 'chat.openai.com': return 'ref-chatgpt'
      case 'perplexity.ai': return 'ref-perplex'
      case 'gemini.google.com': return 'ref-gemini'
      case 'claude.ai': return 'ref-claude'
      case 'copilot.microsoft.com': return 'ref-copilot'
    }
  } catch {
    // Direct traffic and browsers without a usable referrer keep the page-based channel.
  }
}

function channel() {
  const tag = entryVia() || ''
  if (tag === 'gedeeld' || tag.startsWith('gedeeld-')) return 'shared'
  if (tag === 'bewaard') return 'saved'
  const reminder = /^mail-(keuze|mandje|herhaal)-(single|duo|trio)-(none|milk|cream|both)$/.exec(tag)
  if (reminder) return 'mail-' + reminder[1]
  const creative = /^lancering-([ab])-(single|duo|trio)-(none|milk|cream|both)$/.exec(tag)
  if (creative) return 'launch-' + creative[1]
  if (tag.startsWith('lancering')) return 'launch'
  const first = tag.split('-')[0]
  if (first === 'ig') return 'instagram'
  if (['instagram', 'tiktok', 'meta', 'google', 'ads'].includes(first)) return first
  const source = referralChannel()
  if (source) return source
  if (location.pathname === '/serumtest') return 'quiz'
  if (/^\/(journal|gids|vs|alternatives|hyaluronzuur-serum)(\/|$)/.test(location.pathname)) return 'guide'
  return 'store'
}

// The counter has no visitor or session identifier. A local marker prevents a
// reload, back navigation or a second tap from counting the same step twice.
export function countStep(...steps: Stage[]) {
  if (typeof window === 'undefined' || !getConsent().analytics || privatePage(location.pathname)) return
  try {
    const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam' }).format(new Date())
    const key = 'ma-flow-' + day
    const pending = Array.from(new Set(steps)).filter((step) => !sessionStorage.getItem(key + '-' + step))
    if (!pending.length) return
    const stage = pending.length === 1 ? pending[0] : pending
    const via = sessionStorage.getItem(key) || channel()
    sessionStorage.setItem(key, via)
    pending.forEach((step) => sessionStorage.setItem(key + '-' + step, '1'))
    void fetch('/api/jelly/flow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      referrerPolicy: 'no-referrer',
      credentials: 'omit',
      keepalive: true,
      body: JSON.stringify({ analytics: true, stage, channel: via }),
    })
      .then((response) => {
        if (!response.ok) pending.forEach((step) => sessionStorage.removeItem(key + '-' + step))
      })
      .catch(() => {
        try {
          pending.forEach((step) => sessionStorage.removeItem(key + '-' + step))
        } catch {
          /* No storage. */
        }
      })
  } catch {
    // Without local storage, skip the count. The offer still works.
  }
}
