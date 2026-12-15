'use client'

import { Suspense, useEffect, useState } from 'react'
import { Analytics, type BeforeSend } from '@vercel/analytics/next'
import TrackingProvider from './TrackingProvider'
import GoogleAnalytics from './GoogleAnalytics'
import { getConsent, privatePage } from '@/lib/tracking'
import { usePathname } from 'next/navigation'
import { countStep } from '@/lib/jelly-flow'
import { readSelection } from '@/lib/jelly'
import { entryVia, GA_ID } from '@/lib/analytics'

// A script may remain in the page after the visitor changes their preference.
const allowPage: BeforeSend = (event) => {
  if (!getConsent().analytics) return null
  const url = new URL(event.url, window.location.origin)
  if (privatePage(url.pathname) || privatePage(window.location.pathname)) return null
  url.hash = ''
  return { ...event, url: url.href }
}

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
      if (permitted) {
        if (window.location.pathname === '/products/jelly-serum') {
          const query = new URLSearchParams(location.search)
          const { pack, extras } = readSelection(query.get('set'), query.get('extra'))
          if (pack !== 'single') countStep('visit', 'product', pack)
          else countStep('visit', 'product')
          if (extras !== 'none') countStep(extras)
        } else countStep('visit')
      }
    }

    sync()
    window.addEventListener('mauyi:consent-updated', sync)
    return () => window.removeEventListener('mauyi:consent-updated', sync)
  }, [pathname])

  return enabled && !privatePage(pathname) ? (
    <>
      <Analytics beforeSend={allowPage} />
      <GoogleAnalytics />
      <Suspense fallback={null}>
        <TrackingProvider />
      </Suspense>
    </>
  ) : null
}
