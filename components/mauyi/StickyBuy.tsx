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
        <a
          className="action"
          href={href || JELLY_URL + '?via=' + via + '-balk#verkrijgbaar'}
          onClick={(event) => {
            if (!href || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            const choice = document.querySelector<HTMLElement>(href + ' .pack-selector')
            const title = document.querySelector(href + ' .product-heading')
            const panel = document.querySelector(href + ' [data-buy-panel]')
            const action = panel?.querySelector('.signup-success, button[type="submit"]')
            if (!title || !choice || !action) return
            // Keep the selected quantity and the action in view on a short screen.
            const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 82
            const bottom = action.getBoundingClientRect().bottom + 14 - window.innerHeight
            if (bottom <= title.getBoundingClientRect().top - inset) return
            event.preventDefault()
            const checked = choice.querySelector<HTMLInputElement>('input:checked')
            const start = choice.getBoundingClientRect().top - inset
            const limit = (checked || choice).getBoundingClientRect().top - inset
            window.scrollBy({ top: Math.min(Math.max(start, bottom), limit) })
            checked?.focus({ preventScroll: true })
          }}
        >
          {sales ? 'Bestellen' : 'Geef me een seintje'}
        </a>
      ) : (
        <LaunchButton source={via + '-balk'}>Geef me een seintje</LaunchButton>
      )}
    </aside>
  )
}
