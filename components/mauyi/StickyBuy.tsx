'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { JELLY_URL, JELLY_PRICE } from '@/lib/jelly'

/** Small-screen bar that appears once the reader is into the article and hides while the product card is on screen. */
export default function StickyBuy({ sales, via }: { sales: boolean, via: string }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const card = document.querySelector('.sx-product')
    let cardVisible = false
    const update = () => setShow(window.scrollY > 650 && !cardVisible)
    const io = card && 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => { cardVisible = e.isIntersecting; update() }) : null
    if (card && io) io.observe(card)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => { window.removeEventListener('scroll', update); io?.disconnect() }
  }, [])
  return <aside className={'mx-sticky' + (show ? ' is-on' : '')} aria-label="Jelly Serum" aria-hidden={!show}>
    <span><strong>Jelly Serum</strong><small>30 ml · €{JELLY_PRICE} incl. bezorging</small></span>
    <Link href={`${JELLY_URL}?via=${via}-balk#verkrijgbaar`} tabIndex={show ? 0 : -1}>{sales ? 'Bestellen' : 'Meld je aan'}</Link>
  </aside>
}
