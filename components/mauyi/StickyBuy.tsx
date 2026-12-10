'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { JELLY_URL, JELLY_PRICE } from '@/lib/jelly'

/** Small-screen bar that appears once the reader is into the page and hides while a sign-up or product card is on screen. */
export default function StickyBuy({ sales, via, href }: { sales: boolean, via: string, href?: string }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const blockers = document.querySelectorAll('.sx-product, [data-hide-sticky]')
    const visible = new Set<Element>()
    const update = () => setShow(window.scrollY > 650 && visible.size === 0)
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)); update()
    }) : null
    blockers.forEach(b => io?.observe(b))
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => { window.removeEventListener('scroll', update); io?.disconnect() }
  }, [])
  return <aside className={'mx-sticky' + (show ? ' is-on' : '')} aria-label="Jelly Serum" aria-hidden={!show}>
    <span><strong>Jelly Serum</strong><small>30 ml · €{JELLY_PRICE} incl. bezorging</small></span>
    <Link href={href ?? `${JELLY_URL}?via=${via}-balk#verkrijgbaar`} tabIndex={show ? 0 : -1}>{sales ? 'Bestellen' : 'Meld je aan'}</Link>
  </aside>
}
