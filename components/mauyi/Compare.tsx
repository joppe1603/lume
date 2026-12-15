'use client'

import Link from 'next/link'
import { useState } from 'react'
import { JELLY_URL, JELLY_PRICE, JELLY_DUO, JELLY_TRIO, jellyOffer, type JellyPack } from '@/lib/jelly'
import type { Competitor } from '@/lib/seo-pages'

type Choice = Pick<Competitor, 'slug' | 'brand' | 'product' | 'type' | 'fragrance'>

export function ProductTable({ products }: { products: Choice[] }) {
  const [clean, setClean] = useState(false)
  const items = clean ? products.filter((p) => p.fragrance === 'Parfumvrij') : products

  return (
    <section id="vergelijken" className="compare-table">
      <h2>Vergelijk de acht producten</h2>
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
                <Link
                  className="text-link"
                  href={p.slug === 'jelly-serum' ? JELLY_URL + '?via=hub-tabel' : '/alternatives/' + p.slug}
                >
                  {p.slug === 'jelly-serum' ? (
                    'Bekijk het serum'
                  ) : (
                    <>
                      Vergelijk<span className="sr-only"> {p.brand} met MAUYI</span>
                    </>
                  )}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="reference">
        De productnamen verwijzen naar specifieke varianten. Je vindt de bron en het etiket bij elke
        vergelijking. Controleer ook de verpakking die je zelf koopt.
      </p>
    </section>
  )
}

const decimals = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
function amount(input: string) {
  const text = input.trim().replace(/^€\s*/, '')
  return /^\d{1,5}([,.]\d{1,2})?$/.test(text) ? Number(text.replace(',', '.')) : NaN
}

export function PriceCompare({
  label = 'het andere product',
  via = 'hub-prijs',
}: {
  label?: string
  via?: string
}) {
  const [pack, setPack] = useState<JellyPack>('single')
  const offer = jellyOffer(pack)
  const [price, setPrice] = useState('')
  const [shipping, setShipping] = useState('')
  const [volume, setVolume] = useState('')
  const costs = shipping.trim() ? amount(shipping) : 0
  const total = amount(price) + costs
  const ml = amount(volume)
  const perMl = ml > 0 ? total / ml : NaN
  const ready = Number.isFinite(perMl) && amount(price) > 0
  // Work in cents and hundredths of a ml. Round only the final absolute difference.
  const volumeHundredths = Math.round(ml * 100)
  const baseMl = offer.quantity * 30
  const difference = Math.round(total * 100) * baseMl * 100 - offer.total * 100 * volumeHundredths
  const denominator = volumeHundredths * baseMl
  const diff = Math.sign(difference) * Math.floor((2 * Math.abs(difference) + denominator) / (2 * denominator))

  return (
    <section className="price-compare" id="prijs">
      <h2>Wat betaal je per ml?</h2>
      <p>Vul de gegevens van {label} in. Reken met één flacon en de verzendkosten naar jouw adres.</p>
      <fieldset data-private>
        <legend className="sr-only">Prijs en inhoud van {label}</legend>
        <label>
          Prijs (€)
          <input
            type="text"
            inputMode="decimal"
            maxLength={10}
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="Bijv. 25,95"
          />
        </label>
        <label>
          Inhoud (ml)
          <input
            type="text"
            inputMode="decimal"
            maxLength={8}
            value={volume}
            onChange={(event) => setVolume(event.target.value)}
            placeholder="Bijv. 30"
          />
        </label>
        <label>
          Verzending (€)
          <input
            type="text"
            inputMode="decimal"
            maxLength={10}
            value={shipping}
            onChange={(event) => setShipping(event.target.value)}
            placeholder="0,00"
          />
        </label>
      </fieldset>
      <div className="price-packs" role="group" aria-label="Vergelijk met MAUYI">
        <button type="button" aria-pressed={pack === 'single'} onClick={() => setPack('single')}>
          1 flacon · €{JELLY_PRICE}
        </button>
        <button type="button" aria-pressed={offer.duo} onClick={() => setPack('duo')}>
          Duo · €{JELLY_DUO}
        </button>
        <button type="button" aria-pressed={offer.trio} onClick={() => setPack('trio')}>
          Trio · €{JELLY_TRIO}
        </button>
      </div>
      <div className="price-result" role="status" aria-atomic="true">
        <p>
          {offer.trio
            ? 'Het trio van 3 × 30 ml'
            : offer.duo
              ? 'Het duo van 2 × 30 ml'
              : 'Eén flacon MAUYI Jelly Serum van 30 ml'}{' '}
          kost <strong>€{offer.perMl} per ml</strong> inclusief bezorging op één Nederlands adres.
        </p>
        {ready && (
          <p>
            Je vergelijking komt uit op <strong>€{decimals.format(perMl)} per ml</strong>.{' '}
            {diff === 0
              ? 'Dat is afgerond dezelfde prijs.'
              : 'Dat is €' +
                decimals.format(Math.abs(diff) / 100) +
                (diff < 0 ? ' minder' : ' meer') +
                ' per ml dan MAUYI.'}
          </p>
        )}
        {!ready && price && volume && (
          <p>
            Gebruik voor de prijs en inhoud een getal groter dan nul, met maximaal twee decimalen. Laat
            verzending leeg bij gratis bezorging.
          </p>
        )}
      </div>
      {(ready || pack !== 'single') && (
        <Link
          className="text-link"
          href={JELLY_URL + '?via=' + via + (pack !== 'single' ? '&set=' + pack : '')}
        >
          {offer.trio
            ? 'Bekijk het trio van €132'
            : offer.duo
              ? 'Bekijk het duo van €94'
              : 'Bekijk de flacon van €52'}
        </Link>
      )}
    </section>
  )
}
