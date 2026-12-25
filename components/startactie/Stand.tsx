'use client'

import { endDate, type Deal } from '@/lib/startactie'
import css from './Startactie.module.css'

const two = (n: number) => String(n).padStart(2, '0')

export default function Stand({ deal, seconds }: { deal: Deal; seconds: number }) {
  const parts = [
    [Math.floor(seconds / 86400), 'dagen'],
    [two(Math.floor(seconds / 3600) % 24), 'uur'],
    [two(Math.floor(seconds / 60) % 60), 'min'],
    [two(seconds % 60), 'sec'],
  ]
  return (
    <div className={css.stand}>
      <p className={css.left}>
        <strong>Nog {deal.left} van de {deal.limit}</strong> voor deze prijs
      </p>
      <span className={css.bar} aria-hidden="true"><span style={{ width: (deal.left / deal.limit) * 100 + '%' }} /></span>
      <div className={css.clock} aria-hidden="true">
        {parts.map(([value, unit]) => <span key={unit}><b>{value}</b> {unit}</span>)}
      </div>
      <p className={css.small}>Tot en met {endDate(deal)}, of tot de {deal.limit} bestellingen op zijn.</p>
    </div>
  )
}
