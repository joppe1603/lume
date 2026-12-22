'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { defaultConsent, fullConsent, setConsent, syncConsent, trackEvent } from '@/lib/tracking'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const options = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Optional tracking remains off unless the visitor opens Cookiekeuze and opts in.
    function reopen() {
      setVisible(true)
    }
    window.addEventListener('mauyi:cookie-options', reopen)
    return () => window.removeEventListener('mauyi:cookie-options', reopen)
  }, [])

  useEffect(() => {
    if (visible) options.current?.focus({ preventScroll: true })
  }, [visible])

  function choose(all: boolean) {
    const consent = all ? fullConsent() : defaultConsent()
    setConsent(consent)
    void syncConsent(consent)
    void trackEvent({ event_name: 'consent_updated', properties: { choice: all ? 'all' : 'necessary' } })
    setVisible(false)
  }

  if (!visible) return null
  return (
    <div
      className="cookie-options"
      role="dialog"
      aria-label="Cookie-instellingen"
      ref={options}
      tabIndex={-1}
    >
      <p>
        Mogen we tellen via welk kanaal je komt, zoals Google of ChatGPT, en welke winkelstappen je zet? Je keuze geldt 180 dagen.{' '}
        <Link href="/privacy#cookies">Over cookies</Link>
      </p>
      <div>
        <button type="button" onClick={() => choose(false)}>
          Alleen noodzakelijk
        </button>
        <button type="button" onClick={() => choose(true)}>
          Statistieken toestaan
        </button>
      </div>
    </div>
  )
}

export function CookieSettings() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event('mauyi:cookie-options'))}>
      Cookiekeuze
    </button>
  )
}
