'use client'

import { useEffect, useState } from 'react'
import initial from '@/lib/collectie/keuzeprijzen.json'
import css from './ProductChoice.module.css'

type Choices = Record<string, { name: string; size: string; price: number; extra: string | null }>
export default function ProductChoice({ variant }: { variant: string }) {
  const [choices, setChoices] = useState<Choices>(initial)
  const [prices, setPrices] = useState<Record<string, number>>({})
  const [added, setAdded] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/collection', { signal: controller.signal, cache: 'no-store' })
      .then(async (r): Promise<{preview?: Choices; prices?: Record<string, number>}> => r.ok ? await r.json() : {})
      .then(({ preview, prices }) => {
        if (preview && preview[variant]) setChoices(preview)
        if (prices) setPrices(prices)
      }).catch(() => {})
    return () => controller.abort()
  }, [variant])
  const p = choices[variant]
  if (!p) return <small>Deze uitvoering is nog niet te bestellen.</small>
  const live = prices[variant] === p.price
  const extra = p.extra ? choices[p.extra] : null
  const show = extra && (!live || prices[p.extra!] === extra.price)
  const selected = show && added === p.extra
  const total = p.price + (selected ? extra.price : 0)
  return (
    <details className={css.choice}>
      <summary>Bekijk je keuze · €{total}</summary>
      <div>
        <p>{p.name} · {p.size} <strong>€{p.price}</strong></p>
        <form action="/kassa/start" method="post">
          <input type="hidden" name="ma_variant" value={variant} />
          {show && (
            <label>
              <input type="checkbox" name="ma_add" value={p.extra!} checked={!!selected}
                onChange={(e) => setAdded(e.target.checked ? p.extra! : '')} />
              <span>{extra.name} · {extra.size}</span><b>+ €{extra.price}</b>
            </label>
          )}
          <p aria-live="polite">Totaal <strong>€{total}</strong></p>
          {live ? <button type="submit">Naar de kassa · €{total}</button> :
            <small>Afrekenen is nog niet mogelijk.</small>}
        </form>
      </div>
    </details>
  )
}
