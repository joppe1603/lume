'use client'

import type { PricedChoice } from '@/lib/collectie/vergelijkprijzen'
import Link from 'next/link'
import { useState } from 'react'
import type { Competitor } from '@/lib/seo-pages'

type Choice = Pick<Competitor, 'kind' | 'slug' | 'brand' | 'product' | 'type' | 'fragrance'>

export function ProductTable({ products, choices }: { products: Choice[]; choices: PricedChoice[] }) {
  const [clean, setClean] = useState(false)
  const [kind, setKind] = useState<Choice['kind'] | 'all'>('all')
  const groups = [['all', 'Alles'], ['serum', 'Serums en gels'], ['booster', 'Boosters'], ['cream', 'Crèmes']] as const
  const items = products.filter(p => (kind === 'all' || p.kind === kind) && (!clean || p.fragrance === 'Parfumvrij'))

  return (
    <section id="vergelijken" className="compare-table">
      <h2>Vergelijk producten met hyaluronzuur</h2>
      <div role="group" aria-label="Productsoort" className="sx-kinds">
        {groups.map(([key, label]) => (
          <button type="button" key={key} aria-pressed={kind === key} onClick={() => setKind(key)}>{label}</button>
        ))}
      </div>
      <div className="compare-tools">
        <label>
          <input type="checkbox" checked={clean} onChange={(event) => setClean(event.target.checked)} />
          Alleen parfumvrij volgens het merk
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
          {items.map((p) => {
            const choice = p.brand === 'MAUYI' ? choices.find(row => row.slug === p.slug) : undefined
            return (
            <tr key={p.slug}>
              <th scope="row">
                <strong>{p.brand}</strong>
                {p.product}
                {choice && <small className="sx-amount">€{decimals.format(choice.price)} voor {choice.ml} ml · €{decimals.format(choice.price / choice.ml)} per ml</small>}
              </th>
              <td>{p.type}</td>
              <td>{p.fragrance}</td>
              <td>
                <Link className="text-link" href={choice?.href ?? ((p.brand === 'MAUYI' ? '/products/' : '/alternatives/') + p.slug)}>
                  {p.brand === 'MAUYI' ? 'Bekijk' : 'Vergelijk'}<span className="sr-only"> {p.brand} {p.product}</span>
                </Link>
              </td>
            </tr>
            )
          })}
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

export function PriceCompare({ label, choices }: { label?: string; choices: PricedChoice[] }) {
  const [values, setValues] = useState<Amounts[]>([blank, blank])
  const [slugs, select] = useState(() => label
    ? ['', choices[0]?.slug ?? '']
    : [choices[0]?.slug ?? '', choices[1]?.slug ?? ''])
  const selected = slugs.map(slug => choices.find(item => item.slug === slug))
  const [first, second] = values.map((value, i) => {
    const item = selected[i]
    return item ? perHundred({ price: String(item.price), size: String(item.ml), delivery: '0' }) : perHundred(value)
  })
  const names = selected.map((item, i) => item?.name ?? (i === 0 && label ? label : 'Product ' + (i + 1)))
  const fields = [['price', 'Prijs (€)'], ['size', 'Inhoud (ml)'], ['delivery', 'Bezorging (€)']] as const
  const difference = first !== null && second !== null ? Math.round((first - second) * 100) / 100 : null

  return (
    <section className="price-compare" id="prijs">
      <h2>Wat kost een milliliter?</h2>
      <p>{choices.length ? 'De MAUYI-prijzen zijn inclusief standaardbezorging in Nederland. ' : ''}Vul voor een eigen product de prijs en inhoud in. Tel eventuele bezorgkosten één keer mee.</p>
      {values.map((row, i) => (
        <fieldset key={i}>
          <legend>{i === 0 && label ? label : 'Product ' + (i + 1)}</legend>
          {choices.length > 0 && !(label && i === 0) && (
            <select aria-label={'Kies product ' + (i + 1)} value={selected[i]?.slug ?? ''}
              onChange={event => {
                const slug = event.currentTarget.value
                select(old => old.map((x, index) => index === i ? slug : x))
              }}>
              <option value="">Zelf invullen</option>
              {choices.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
          )}
          {selected[i] ? (
            <Link className="text-link" prefetch={false} href={selected[i].href}>
              Bekijk {selected[i].name} · {selected[i].ml} ml · €{decimals.format(selected[i].price)}
            </Link>
          ) : fields.map(([name, text]) => (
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
      <button type="button" className="text-link" onClick={() => { select(['', '']); setValues([blank, blank]) }}>Wis bedragen en inhoud</button>
    </section>
  )
}
