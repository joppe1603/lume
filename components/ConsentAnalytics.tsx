'use client'
import { useEffect } from 'react'
import { getConsent, privatePage, clearOptionalStorage } from '@/lib/tracking'
import { usePathname } from 'next/navigation'
import { countStep } from '@/lib/jelly-flow'
import { readSelection } from '@/lib/jelly'
import { entryVia } from '@/lib/analytics'
export default function ConsentAnalytics() {
  const pathname = usePathname()
  useEffect(() => {
    function sync() {
      if (!getConsent().analytics) {
        clearOptionalStorage()
        return
      }
      if (privatePage(location.pathname)) return
      entryVia()
      if (location.pathname === '/products/jelly-serum') {
        const query = new URLSearchParams(location.search)
        const { pack, extras } = readSelection(query.get('set'), query.get('extra'))
        if (pack !== 'single') countStep('visit', 'product', pack)
        else countStep('visit', 'product')
        if (extras !== 'none') countStep(extras)
      } else countStep('visit')
    }
    sync()
    window.addEventListener('mauyi:consent-updated', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('mauyi:consent-updated', sync)
      window.removeEventListener('storage', sync)
    }
  }, [pathname])
  return null
}
