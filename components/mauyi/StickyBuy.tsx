'use client'

import { useEffect, useState } from 'react'
import { useOffer } from '@/components/jelly/Offer'
import { JELLY_URL } from '@/lib/jelly'
import OrderButton from '@/components/jelly/OrderButton'

export default function StickyBuy({
  sales,
  via,
  href,
  bundle,
}: {
  sales: boolean
  via: string
  href?: string
  bundle?: { href: string; total: number; count: number }
}) {
  const { volume, total, extras, quantity, pack, available } = useOffer()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const panel = href && document.querySelector(href + ' [data-buy-panel]')
    const start = panel || document.querySelector('[data-sticky-start], .water-cover, .sx-head')
    if (!start || !window.IntersectionObserver) return
    const visible = new Set<Element>()
    let pastStart = false
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === start) pastStart = entry.boundingClientRect.bottom <= 0
          if (entry.isIntersecting) visible.add(entry.target)
          else visible.delete(entry.target)
        }
        setShow(pastStart && visible.size === 0)
      },
      { rootMargin: '0px' },
    )
    observer.observe(start)
    document
      .querySelectorAll('.sx-product, [data-hide-sticky], #footer')
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [href])

  if (!show) return null
  if (bundle)
    return (
      <aside className="quick-shop" aria-label="Prijs van de combinatie">
        <span>
          <strong>Met serum</strong>
          <small>
            {bundle.count} producten · €{bundle.total}
          </small>
        </span>
        <a className="action" href={bundle.href}>
          Bekijk de set
        </a>
      </aside>
    )
  return (
    <aside className="quick-shop" aria-label="Prijs en beschikbaarheid">
      <span>
        <strong>{extras === 'none' ? 'Jelly Serum' : 'Jouw set'}</strong>
        <small>
          {extras === 'none' ? volume : quantity + (extras === 'both' ? 2 : 1) + ' producten'} &nbsp; / &nbsp;
          €{total}
        </small>
      </span>
      {sales && available && href ? (
        <OrderButton sales={sales} pack={pack} extras={extras} compact />
      ) : (
        <a className="action" href={href || JELLY_URL + '?via=' + via + '-balk'}>
          {via === 'product' ? 'Naar mijn keuze' : sales ? 'Kies je serum' : 'Bekijk serum'}
        </a>
      )}
    </aside>
  )
}
