'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'
import { packageMeasure, unitPriceText } from '@/lib/eenheidsprijs'
import styles from './Themas.module.css'

export type ComparisonOption = {
  key: string
  product: string
  label: string
  size: string
  amount: number
  photo: string
  href: string
  points: string[]
}

function difference(a: ComparisonOption, b: ComparisonOption) {
  const x = packageMeasure(a.size)
  const y = packageMeasure(b.size)
  if (!x || !y || x.label !== y.label) return 'Vergelijk de prijs per eenheid op elke kaart.'
  // Compare the same unit only, using the amounts displayed to the visitor.
  const left = Math.round(a.amount * x.base * 100 / x.amount)
  const right = Math.round(b.amount * y.base * 100 / y.amount)
  if (left === right) return 'Beide kosten evenveel per ' + x.label + '.'
  const cheaper = left < right ? a : b
  const gap = (Math.abs(left - right) / 100).toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return cheaper.label + ' kost €' + gap + ' minder per ' + x.label + '.'
}

type Formats = { regular: string; mini: string; label: string }
export default function Vergelijk({ rows, title, sizes }: {
  rows: ComparisonOption[]; title: string; sizes: Formats[]
}) {
  const pairs = useMemo(() => {
    const formats = sizes.flatMap(f => {
      const indices = [f.regular, f.mini].map(slug => rows.findIndex(row => row.product === slug))
      if (indices.includes(-1)) return []
      return [{ id: 'vergelijk-' + f.mini, label: f.label, indices }]
    })
    const indices = ['hyaluron-gel', 'hydraterend-serum'].map(slug => rows.findIndex(row => row.product === slug))
    if (indices.includes(-1)) return formats
    return [{ id: 'vergelijk-hyaluronzuur', label: 'Hyalurongel en serum', indices }, ...formats]
  }, [sizes, rows])
  const [picked, set] = useState([0, 1])
  const element = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const openFromGuide = () => {
      const hash = window.location.hash
      const pair = pairs.find(p => '#' + p.id === hash)
      if (!element.current || (!pair && hash !== '#vergelijken')) return
      element.current.open = true
      if (pair) {
        set(pair.indices)
        element.current.scrollIntoView({ block: 'start' })
      }
    }
    openFromGuide()
    window.addEventListener('hashchange', openFromGuide)
    return () => window.removeEventListener('hashchange', openFromGuide)
  }, [pairs])
  if (rows.length < 2 || !rows[picked[0]] || !rows[picked[1]]) return null
  return (
    <details className={styles.compare} id="vergelijken" ref={element}>
      <summary>Vergelijk twee producten</summary>
      <div className={styles.body}>
        <h2>{picked[0] === 0 && picked[1] === 1 ? title : 'Jouw vergelijking'}</h2>
        {pairs.length > 0 && (
          <div className={styles.quick} role="group" aria-label="Kies een vergelijking">
            <span>{pairs.some(p => p.id === 'vergelijk-hyaluronzuur') ? 'Snel vergelijken' : 'Mini of groot?'}</span>
            {pairs.map(pair => (
              <button key={pair.id} id={pair.id} type="button"
                aria-pressed={pair.indices.every((n, i) => n === picked[i])}
                onClick={() => set(pair.indices)}>
                {pair.label}
              </button>
            ))}
          </div>
        )}
        <div className={styles.panes}>
          {picked.map((index, i) => {
            const row = rows[index]
            return (
              <div key={i} className={styles.pane}>
                <label>
                  <span>{i === 0 ? 'Eerste product' : 'Tweede product'}</span>
                  <select value={index} onChange={(e) => {
                    const value = Number(e.currentTarget.value)
                    if (rows[value] && value !== picked[1-i]) set(i ? [picked[0],value] : [value,picked[1]])
                  }}>
                    {rows.map((entry, n) => <option value={n} key={entry.key} disabled={n===picked[1-i]}>{entry.label}</option>)}
                  </select>
                </label>
                <div aria-live="polite">
                  <div className={styles.bottle}>
                    <Image src={row.photo} width={156} height={180} sizes="130px" alt={'MAUYI ' + row.label} loading="lazy" />
                  </div>
                  <h3>{row.label}</h3>
                  <p>{row.size} · €{row.amount.toLocaleString('nl-NL')}</p>
                  <p className={styles.unit}>{unitPriceText(row.amount, row.size)}</p>
                  <ul>{row.points.map(point => <li key={point}>{point}</li>)}</ul>
                </div>
                <Link className="text-link" href={row.href} prefetch={false} aria-label={'Bekijk ' + row.label}>Bekijk product</Link>
              </div>
            )
          })}
        </div>
        <p className={styles.result} role="status">{difference(rows[picked[0]],rows[picked[1]])}</p>
      </div>
    </details>
  )
}
