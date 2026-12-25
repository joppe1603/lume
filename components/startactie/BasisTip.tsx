'use client'

import { useEffect, useState } from 'react'
import { showCart } from '@/components/mauyi/mand'
import { wholeEuro, type Deal } from '@/lib/startactie'
import { loadDeal } from './actie'
import { basisNames, names } from './basis'
import css from './Startactie.module.css'

// On the page of one of the three products: the other two with the promotion.
export default function BasisTip({ variant, price }: { variant: string; price: number }) {
  const [deal, setDeal] = useState<Deal | null>(null)
  const part = Object.hasOwn(basisNames, variant)
  useEffect(() => {
    if (!part) return
    let gone = false
    void loadDeal().then((found) => { if (!gone) setDeal(found) })
    return () => { gone = true }
  }, [part])
  if (!deal || !part || !deal.set.includes(variant) || !deal.set.every((id) => basisNames[id])) return null
  const others = deal.set.filter((id) => id !== variant)
  const extra = deal.cents - Math.round(price * 100)
  return (
    <aside className={css.tip} aria-label="Startactie De Basis">
      <p><strong>Neem De Basis en bespaar {wholeEuro(deal.regular - deal.cents)}</strong></p>
      <p>Met {names(others)} erbij betaal je {wholeEuro(deal.cents)} in plaats van {wholeEuro(deal.regular)}.</p>
      <button type="button" onClick={() => {
        if (!showCart({ item: { set: deal.set, cents: deal.cents, deal: true }, summary: 'De Basis' })) window.location.assign('/#basis')
      }}>Alle drie · nog {wholeEuro(extra)} erbij</button>
    </aside>
  )
}
