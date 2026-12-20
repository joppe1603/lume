'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { unitPriceText } from '@/lib/eenheidsprijs'
import type { SizeChoice } from '@/lib/collectie/formaten'
import css from './Formaatkeuze.module.css'

const currency = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 })
const euro = (amount: number) => '€' + currency.format(amount)

export default function Formaatkeuze({ items }: { items: SizeChoice[] }) {
  const [picked, choose] = useState('')
  const selected = items.find(row => row.slug === picked) ?? items[0]
  if (!selected) return null
  const { small, large, comparison } = selected
  const delta = Math.round(100 * large.price - 100 * small.price) / 100
  return (
    <section className={css.chooser} aria-labelledby="formaten-titel" id="mini-of-groot">
      <div className={css.intro}>
        <h2 id="formaten-titel">Mini of groot?</h2>
        <p>Vergelijk wat je nu betaalt en hoeveel er in de hele verpakking zit.</p>
        <label>
          Kies je product
          <select value={selected.slug} onChange={event => choose(event.target.value)}>
            {items.map(i => <option key={i.slug} value={i.slug}>{i.large.name}</option>)}
          </select>
        </label>
        <p className={css.diff} role="status" aria-atomic="true">
          {delta === 0 ? 'Voor hetzelfde bedrag' : <>Voor <strong>{euro(Math.abs(delta))} {delta > 0 ? 'meer' : 'minder'}</strong></>}
          {' '}krijg je <strong>{large.ml - small.ml} ml extra</strong> in de grote verpakking.
        </p>
        <Link prefetch={false} href={comparison} className="text-link">Vergelijk alle kenmerken</Link>
      </div>
      <div className={css.options}>
        {[small, large].map((item, index) => (
          <Link href={item.href} key={item.href} prefetch={false} aria-label={item.name + ', ' + item.size + ', ' + euro(item.price)}>
            <Image key={item.photo} alt={item.name} src={item.photo} width={280} height={300}
              sizes="(max-width: 760px) 40vw, 220px" loading="lazy" unoptimized={item.photo.startsWith('/kassa/')} />
            <strong>{index ? 'Groot' : 'Mini'} · {euro(item.price)}</strong>
            <span>{item.size}{!index && ' (' + item.ml + ' ml)'}</span>
            <span>{unitPriceText(item.price, item.size)}</span>
            <span className="text-link">Bekijk {index ? 'groot' : 'mini'}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
