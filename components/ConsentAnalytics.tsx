'use client'

import { Suspense, useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/next'
import TrackingProvider from './TrackingProvider'
import GoogleAnalytics from './GoogleAnalytics'
import { getConsent, privatePage } from '@/lib/tracking'
import { usePathname } from 'next/navigation'
import { entryVia, GA_ID } from '@/lib/analytics'

export default function ConsentAnalytics() {
  const [enabled, setEnabled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    // Remember the landing ?via= tag for the sign-up source, with or without analytics consent.
    entryVia()
    function sync() {
      const permitted = getConsent().analytics && !privatePage(window.location.pathname)
      if (GA_ID) Object.assign(window, { ['ga-disable-' + GA_ID]: !permitted })
      setEnabled(permitted)
    }

    sync()
    window.addEventListener('mauyi:consent-updated', sync)
    return () => window.removeEventListener('mauyi:consent-updated', sync)
  }, [pathname])

  return enabled && !privatePage(pathname) ? (
    <>
      <Analytics />
      <GoogleAnalytics />
      <Suspense fallback={null}>
        <TrackingProvider />
      </Suspense>
    </>
  ) : null
}
