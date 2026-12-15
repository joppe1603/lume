'use client'

import { useEffect, useState } from 'react'
import { useOffer } from '@/components/jelly/Offer'
import { JELLY_URL } from '@/lib/jelly'
import { LaunchButton } from './LaunchPanel'

export default function StickyBuy({ sales, via, href }: { sales: boolean; via: string; href?: string }) {
  const { volume, total } = useOffer()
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
        setShow((!!panel || pastStart) && visible.size === 0)
      },
      { rootMargin: panel ? '0px 0px -86px' : '0px' },
    )
    observer.observe(start)
    document
      .querySelectorAll('.sx-product, [data-hide-sticky], #footer')
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [href])

  if (!show) return null
  return (
    <aside className="quick-shop" aria-label="Prijs en beschikbaarheid">
      <span>
        <strong>Jelly Serum</strong>
        <small>
          {volume} &nbsp; / &nbsp; €{total}
        </small>
      </span>
      {sales || href ? (
        <a className="action" href={href || JELLY_URL + '?via=' + via + '-balk#verkrijgbaar'}>
          {sales ? 'Bestellen' : 'Geef me een seintje'}
        </a>
      ) : (
        <LaunchButton source={via + '-balk'}>Geef me een seintje</LaunchButton>
      )}
    </aside>
  )
}
