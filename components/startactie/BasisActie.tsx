'use client'

import { useEffect, useState } from 'react'
import BasisKnop from '@/components/collectie/BasisKnop'
import { deliveryTime } from '@/lib/levertijd'
import { wholeEuro, type Deal } from '@/lib/startactie'
import { loadDeal, useCountdown } from './actie'
import Stand from './Stand'
import css from './Startactie.module.css'

// The regular price is in the page itself. The promotion replaces it only after
// the shop has confirmed the same three products and the same regular total.
export default function BasisActie({ items, total }: { items: { id: string; price: number }[]; total: number }) {
  const [deal, setDeal] = useState<Deal | null>(null)
  const seconds = useCountdown(deal?.ends)
  useEffect(() => {
    let gone = false
    void loadDeal().then((found) => {
      const same = found && found.regular === Math.round(total * 100) && items.every(({ id }) => found.set.includes(id))
      if (!gone && same) setDeal(found)
    })
    return () => { gone = true }
  // The three products are fixed for this page.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const on = deal && seconds > 0
  return (
    <>
      {on ? (
        <>
          <p className="ma-basics-total"><span>Los samen</span><s>{wholeEuro(deal.regular)}</s></p>
          <p className={'ma-basics-total ' + css.now}><span>Startactie, met gratis bezorging</span><strong>{wholeEuro(deal.cents)}</strong></p>
          <Stand deal={deal} seconds={seconds} />
        </>
      ) : (
        <p className="ma-basics-total"><span>Samen, met gratis bezorging</span><strong>€{total}</strong></p>
      )}
      <p className="ma-basics-term">Levertijd: {deliveryTime}</p>
      <BasisKnop items={items} total={on ? deal.cents / 100 : total} deal={!!on} />
      {on && <p className={css.small}>De korting geldt als alle drie de producten in je winkelmand liggen.</p>}
    </>
  )
}
