'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useRef } from 'react'
import { showCart } from '../mauyi/mand'
import type { Duo } from '@/lib/collectie/duos'
import css from './Duo.module.css'

const money = (price: number) => price.toLocaleString('nl-NL', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(price) ? 0 : 2 })

export function DuoCard({ duo, compact = false, first = false }: { duo: Duo; compact?: boolean; first?: boolean }) {
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const pending = useRef(false)
  const { main, extra } = duo
  async function add() {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    setNotice('')
    try {
      const response = await fetch('/api/collection', { cache: 'no-store', signal: AbortSignal.timeout(8000) })
      if (!response.ok) throw new Error()
      const current = await response.json()
      if (current.preview?.[main.id]?.extra !== extra.id || !duo.items.every(item =>
        current.prices?.[item.id] === item.price &&
        current.preview?.[item.id]?.size === item.size &&
        current.preview?.[item.id]?.price === item.price)) {
        setNotice('Deze combinatie is gewijzigd. Bekijk de actuele opties per product.')
        return
      }
      if (!showCart({ item: { ma_variant: main.id, ma_add: extra.id } }))
        setNotice('Open een product om het los in je winkelmand te leggen.')
    } catch {
      setNotice('Prijzen laden lukte niet. Probeer het opnieuw of open een product.')
    } finally {
      pending.current = false
      setBusy(false)
    }
  }
  return (
    <article id={duo.slug} className={css.card} aria-labelledby={'duo-' + duo.slug}>
      <div className={css.copy}>
        <span className={css.kicker}>{duo.category} · Twee stappen</span>
        <h2 id={'duo-' + duo.slug}>{duo.title}</h2>
        <p>{duo.text}</p>
      </div>
      <div className={css.products}>
        {duo.items.map((item, i) => (
          <Link key={item.id} href={item.url} className={css.product} prefetch={false}>
            <span className={css.shot}>
              <Image src={item.photo} alt="" width={340} height={390} priority={first}
                sizes="(max-width: 720px) 42vw, (max-width: 1100px) 24vw, 270px" />
              <span aria-hidden="true">0{i+1}</span>
            </span>
            <strong>{item.name}</strong>
            <span>{item.size} · {money(item.price)}</span>
          </Link>
        ))}
      </div>
      <div className={css.buy}>
        <button type="button" className={css.action} disabled={busy} onClick={add} aria-describedby={'duo-' + duo.slug}>
          <span>{busy ? 'Prijs controleren…' : 'Beide in winkelmand'}</span><span>{money(duo.sum)}</span>
        </button>
        {notice && <p role="status">{notice}</p>}
        <Link prefetch={false} href={compact ? '/routine/duos' : duo.compare} className={css.more}>
          {compact ? 'Bekijk alle duo’s' : duo.label}
        </Link>
      </div>
    </article>
  )
}
