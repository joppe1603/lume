'use client'

import { Suspense, useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/next'
import TrackingProvider from './TrackingProvider'
import GoogleAnalytics from './GoogleAnalytics'
import { getConsent } from '@/lib/tracking'
import { entryVia } from '@/lib/analytics'

export default function ConsentAnalytics() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    // Remember the landing ?via= tag for the sign-up source, with or without analytics consent.
    entryVia()
    function sync() {
      setEnabled(getConsent().analytics)
    }

    sync()
    window.addEventListener('mauyi:consent-updated', sync)
    return () => window.removeEventListener('mauyi:consent-updated', sync)
  }, [])

  return enabled ? <><Analytics /><GoogleAnalytics /><Suspense fallback={null}><TrackingProvider /></Suspense></> : null
}

