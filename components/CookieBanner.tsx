'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { defaultConsent, fullConsent, hasStoredConsent, setConsent, syncConsent, trackEvent } from '@/lib/tracking'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!hasStoredConsent()) setVisible(true)
  }, [])

  function accept() {
    const consent = fullConsent()
    setConsent(consent)
    void syncConsent(consent)
    void trackEvent({ event_name: 'consent_updated', properties: { choice: 'all' } })
    setVisible(false)
  }

  function necessary() {
    const consent = defaultConsent()
    setConsent(consent)
    void syncConsent(consent)
    void trackEvent({ event_name: 'consent_updated', properties: { choice: 'necessary' } })
    setVisible(false)
  }

  if (!visible) return null
  return (
        <div
          role="dialog"
          aria-label="Cookie-instellingen"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-sm z-[60]"
        >
          <div className="bg-[#1A1A1A] rounded-2xl px-5 py-4 border border-white/8 shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
            {/* Top */}
            <div className="flex items-start gap-3 mb-3">
              <div className="shrink-0 mt-0.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 22C12 22 3 17 3 10a9 9 0 0118 0c0 7-9 12-9 12z"/>
                  <circle cx="12" cy="10" r="2"/>
                </svg>
              </div>
              <div>
                <p className="text-white text-[13px] font-medium leading-snug mb-1">
                  Wij gebruiken cookies
                </p>
                <p className="text-stone-300 text-[12px] font-light leading-relaxed">
                  Met je toestemming meten we bezoek en campagnes en herkennen we je apparaat. Lees ons{' '}
                  <Link href="/privacy" className="text-[#C9A96E] underline underline-offset-2 hover:text-[#E8C98A] transition-colors">
                    privacybeleid
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-3">
              <button
                onClick={accept}
                className="flex-1 min-h-11 border border-[#d6b98c] text-[#f3dfc1] hover:bg-white/10 text-[13px] font-medium py-2.5 rounded-lg"
              >
                Alles accepteren
              </button>
              <button
                onClick={necessary}
                className="flex-1 min-h-11 border border-[#d6b98c] text-[#f3dfc1] hover:bg-white/10 text-[13px] font-medium py-2.5 rounded-lg"
              >
                Alleen noodzakelijk
              </button>
            </div>
          </div>
        </div>
  )
}
