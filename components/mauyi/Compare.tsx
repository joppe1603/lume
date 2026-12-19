'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Competitor } from '@/lib/seo-pages'

type Choice = Pick<Competitor, 'slug' | 'brand' | 'product' | 'type' | 'fragrance'>

export function ProductTable({ products }: { products: Choice[] }) {
  const [clean, setClean] = useState(false)
  const items = clean ? products.filter((p) => p.fragrance === 'Parfumvrij') : products

  return (
    <section id="vergelijken" className="compare-table">
      <h2>Vergelijk de producten</h2>
      <div className="compare-tools">
        <label>
          <input type="checkbox" checked={clean} onChange={(event) => setClean(event.target.checked)} />
          Alleen door het merk als parfumvrij aangeduid
        </label>
        <span role="status">
          {items.length} van {products.length}
        </span>
      </div>
      <table aria-label="Producten, textuur en geur">
        <thead>
          <tr>
            <th scope="col">Product</th>
            <th scope="col">Samenstelling</th>
            <th scope="col">Geur</th>
            <th scope="col">
              <span className="sr-only">Details</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.slug}>
              <th scope="row">
                <strong>{p.brand}</strong>
                {p.product}
              </th>
              <td>{p.type}</td>
              <td>{p.fragrance}</td>
              <td>
                <Link className="text-link" href={(p.brand === 'MAUYI' ? '/products/' : '/alternatives/') + p.slug}>
                  {p.brand === 'MAUYI' ? 'Bekijk' : 'Vergelijk'}<span className="sr-only"> {p.brand} {p.product}</span>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="reference">
        De vergelijking geldt voor de genoemde uitvoeringen. ‘Controleer etiket’ betekent dat we geen
        uitspraak doen over de geur. Kijk altijd op de verpakking die je zelf koopt.
      </p>
    </section>
  )
}

const decimals = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
function amount(input: string) {
  const text = input.trim().replace(/^€\s*/, '')
  return /^\d{1,5}([,.]\d{1,2})?$/.test(text) ? Number(text.replace(',', '.')) : NaN
}

type Amounts = { price: string; size: string; delivery: string }

const blank = { price: '', size: '', delivery: '' }

function perHundred({ price, size, delivery }: Amounts) {
  const product = amount(price)
  const ml = amount(size)
  const shipping = delivery.trim() ? amount(delivery) : 0
  if (!(product > 0 && ml > 0 && shipping >= 0)) return null
  return Math.round((product + shipping) * 10000 / ml) / 100
}

export function PriceCompare({ label }: { label?: string }) {
  const [values, setValues] = useState<Amounts[]>([blank, blank])
  const [first, second] = values.map(perHundred)
  const names = [label || 'Product 1', label ? 'Andere flacon' : 'Product 2']
  const fields = [['price', 'Prijs (€)'], ['size', 'Inhoud (ml)'], ['delivery', 'Bezorging (€)']] as const
  const difference = first !== null && second !== null ? Math.round((first - second) * 100) / 100 : null

  return (
    <section className="price-compare" id="prijs">
      <h2>Wat kost een milliliter?</h2>
      <p>Vul de prijzen en inhoud van twee flacons in. Laat de bezorgkosten leeg als ze inbegrepen zijn.</p>
      {values.map((row, i) => (
        <fieldset key={i}>
          <legend>{names[i]}</legend>
          {fields.map(([name, text]) => (
            <label key={name}>
              {text}
              <input
                type="text"
                inputMode="decimal"
                maxLength={9}
                autoComplete="off"
                placeholder={name === 'delivery' ? '0,00' : undefined}
                value={row[name]}
                aria-invalid={Boolean(row[name].trim()) && !(name === 'delivery' ? amount(row[name]) >= 0 : amount(row[name]) > 0)}
                onChange={(event) => {
                  const value = event.currentTarget.value
                  setValues((previous) => previous.map((item, index) => index === i ? { ...item, [name]: value } : item))
                }}
              />
            </label>
          ))}
        </fieldset>
      ))}
      <div className="price-result" aria-live="polite" aria-atomic="true">
        {[first, second].map((total, i) => total !== null ? (
          <p key={i}><strong>{names[i]}</strong> €{decimals.format(total / 100)} per ml · €{decimals.format(total)} per 100 ml</p>
        ) : null)}
        {difference !== null ? (
          <p>{difference === 0 ? 'Beide kosten afgerond evenveel per 100 ml.' :
            names[difference < 0 ? 0 : 1] + ' kost €' + decimals.format(Math.abs(difference)) + ' minder per 100 ml.'}</p>
        ) : (
          <p>Gebruik voor prijs en inhoud een getal groter dan nul met maximaal twee decimalen.</p>
        )}
      </div>
      <button type="button" className="text-link" onClick={() => setValues([blank, blank])}>Wis bedragen en inhoud</button>
    </section>
  )
}
