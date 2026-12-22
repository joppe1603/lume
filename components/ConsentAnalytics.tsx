'use client'
import { useEffect } from 'react'
import { getConsent, privatePage, clearOptionalStorage } from '@/lib/tracking'
import { usePathname } from 'next/navigation'
import { countStep } from '@/lib/jelly-flow'
import { readSelection } from '@/lib/jelly'
import { entryVia } from '@/lib/analytics'
function sync() {
  if (!getConsent().analytics) {
    clearOptionalStorage()
    return
  }
  if (privatePage(location.pathname)) return
  entryVia()
  // Only flag a product page when WooCommerce provided a real offer.
  // Keep the address, product, search terms and question answers out of the counter.
  const offer = location.pathname.startsWith('/products/') &&
    document.querySelector('[data-ma-offer="available"]')
  if (offer && location.pathname === '/products/jelly-serum') {
    const query = new URLSearchParams(location.search)
    const { pack, extras } = readSelection(query.get('set'), query.get('extra'))
    if (pack !== 'single') countStep('visit', 'product', pack)
    else countStep('visit', 'product')
    if (extras !== 'none') countStep(extras)
  } else if (offer) countStep('visit', 'product')
  else countStep('visit')
}

// Next may commit the new pathname before the streamed product is present.
// Recheck after a real offer mounts. The existing per-step guard prevents double counts.
export function AvailableOffer() {
  useEffect(sync, [])
  return null
}

export default function ConsentAnalytics() {
  const pathname = usePathname()
  useEffect(() => {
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
