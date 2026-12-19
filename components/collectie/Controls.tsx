'use client'

import { unitPriceText } from '@/lib/eenheidsprijs'
import { Choice as ProductChoice, useOfferList } from './ProductChoice'
import variantPhotos from '@/lib/collectie/keuzebeeld.json'
import priceMap from '@/lib/collectie/keuzeprijzen.json'
import Pluspunten from '@/components/collectie/Pluspunten'
import Link from 'next/link'
import { Children, useEffect, useState, type ReactNode } from 'react'
import type { MatchedChoice, MatchingLink } from '@/lib/collectie'
import { jellyOffer, PRODUCTS, type JellyExtras } from '@/lib/jelly'
import OrderButton from '@/components/jelly/OrderButton'
import { PackShot } from './Pack'
import { Kaartbeeld } from './Kaartbeeld'
import { SaveFavourite } from './Favourites'
import { canOrder, type Offers } from '@/lib/offer-state'
import OntwerpGalerij from './OntwerpGalerij'
import Tintkeuze from './Tintkeuze'
import { Plus } from '@/components/mauyi/icons'
import { findPage, searchTerms, type SearchPage } from '@/lib/page-search'

function useSelection(field: string, ids: string[]) {
  const [selected, setSelected] = useState('')
  const key = ids.join('|')
  useEffect(() => {
    const sync = () => {
      const v = new URLSearchParams(location.search).get(field)
      setSelected(v && key.split('|').includes(v) ? v : '')
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [field, key])
  function select(id: string) {
    const u = new URL(location.href)
    if (id) u.searchParams.set(field, id)
    else u.searchParams.delete(field)
    history.replaceState(history.state, '', u.href)
    setSelected(id)
  }
  return [selected, select] as const
}
const labelFor: Record<MatchingLink['style'], string> = {
  mini: 'Eerst proberen',
  large: 'Ook in groot formaat',
  box: 'Ook in deze set',
  scent: 'In dezelfde geurrichting',
  part: 'In de set',
  tone: 'Vergelijk dezelfde kleurnaam',
}
function MatchLine({ item: x }: { item: MatchingLink }) {
  const isPart = x.style === 'part'
  return (
    <Link href={x.href} className={'mc-match mc-match-' + x.style} prefetch={false}>
      <PackShot photo={x.photo} />
      <span>
        {!isPart && <small>{labelFor[x.style]}</small>}
        <strong>{x.name}</strong>
        {x.detail && <span className="mc-match-detail"> · {x.detail}</span>}
      </span>
      <span aria-hidden="true" className="mc-look">
        Bekijk
      </span>
    </Link>
  )
}
type Item = MatchedChoice & { picture: string }
type DetailProps = {
  initialId?: string
  items: Item[]
  name: string
  path: string
  group: string
  introduction: string
  sectionName: string
  sectionUrl: string
}

const summaries: Record<string, string> = {
  'keratine-shampoo': 'Masseer in nat haar en spoel uit. Gebruik daarna de conditioner in de lengtes en punten.',
  'keratine-conditioner': 'Verdeel na het wassen over de lengtes en punten en spoel uit.',
  'mini-keratine-masker': 'Een haarmasker in een sachet, voor onderweg of om te proberen.',
  'niacinamide-exosomen-serum': 'Een vloeibaar serum met niacinamide voor onder je dagcrème.',
  'lichte-gezichtscreme': 'Een lichte crème voor de onzuivere huid.',
  'nachtcreme-zonder-parfum': 'Parfumvrije crème voor de avond.',
  'hydratatie-set': 'Reinigingsolie, gel en dagcrème in één set.',
  'vitamine-c-serum': 'Breng het serum aan op een schoon gezicht, vóór je crème.',
}
export function VariantSelection({
  initialId,
  items,
  name,
  path,
  introduction,
  group,
  sectionName,
  sectionUrl,
}: DetailProps) {
  const [id, choose] = useSelection(
    'variant',
    items.map((i) => i.id),
  )
  const offers = useOfferList()
  const canBuy = (key: string) => !!offers.choices[key] && offers.prices[key] === offers.choices[key].price
  const first = items.find((item) => canBuy(item.id)) ?? items.find((item) => offers.choices[item.id]) ?? items[0]
  // Render the URL-selected variant on the server. Checkout still needs a fresh Woo check.
  const selected = id || (offers.settled ? '' : initialId)
  const v = items.find((i) => i.id === selected) || first
  if (!v) return null
  const option = offers.choices[v.id]
  const perUnit = option && unitPriceText(option.price, option.size)
  const multiple = items.length > 1
  const swatches = group === 'make-up' && multiple && items.every((i) => i.swatch)
  const chosenPath = path + (multiple ? '?variant=' + encodeURIComponent(v.id) : '')
  const description = [
    v.size || (v.inside.length ? v.inside.length + ' producten' : ''),
    multiple && v.label.indexOf(v.size + ' · ') !== 0 ? v.label : '',
  ]
    .filter(Boolean)
    .join(' · ')
  const label =
    group === 'huis' ||
    (group === 'lichaam' && multiple && items.every((o) => !o.label.toLowerCase().includes('fles')))
      ? 'Kies je geur'
      : 'Kies je uitvoering'
  return (
    <section className="mc-detail mc-focus" aria-labelledby="product-heading">
      <OntwerpGalerij
        key={v.picture}
        photo={v.picture}
        name={name}
        label={multiple ? v.label : v.size}
        inside={v.inside}
      />
      <div className="mc-sheet">
        <div className="mc-meta">
          <Link href={sectionUrl}>{sectionName}</Link>
          <span>{option?.size || v.size}{perUnit && ' · ' + perUnit}</span>
        </div>
        <div className="ma-title-row"><h1 id="product-heading">{name}</h1>
          {option && <strong>€{option.price}</strong>}
        </div>
        <p className="mc-open">{summaries[path.split('/').pop() || ''] || introduction.split(/(?<=[.!?]) /)[0]}</p>
        <Pluspunten slug={path.split('/').pop() || ''} />
        <div className="mc-variants">
          {swatches ? (
            <Tintkeuze items={items} active={v} choose={choose} canBuy={canBuy} settled={offers.settled} />
          ) : multiple && (
            <fieldset>
              <legend>{label}</legend>
              <div>
                {items.map((x) => (
                  <label key={x.id} className={x === v ? 'picked' : ''}>
                    <input
                      type="radio"
                      name="variant"
                      value={x.id}
                      checked={x === v}
                      onChange={() => choose(x.id)}
                    />
                    {x.swatch && (
                      <span aria-hidden="true" className="mc-dot" style={{ backgroundColor: x.swatch }} />
                    )}
                    <span>{x.label}{offers.choices[x.id] && ' · €' + offers.choices[x.id].price}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {multiple && description && !v.size && (
            <p className="mc-size" aria-live="polite">
              {description}
            </p>
          )}
          {offers.choices[v.id] ? <ProductChoice key={v.id} variant={v.id} offers={offers} /> :
            <SaveFavourite name={name} path={chosenPath} />}
          <div className="mc-questions">
            {v.ingredients.length > 0 && (
              <details>
                <summary>
                  {group === 'huis' ? 'Geurstoffen' : 'Welke ingrediënten zitten erin?'}
                  <Plus size={18} />
                </summary>
                <p>{v.ingredients.join(' · ')}</p>
                <small>
                  Een selectie voor deze uitvoering. Controleer voor gebruik het volledige etiket.
                </small>
              </details>
            )}
          </div>
          <div className="mc-help-links">
            <a className="text-link" href="#gebruik">{v.inside.length ? 'In de set' : 'Gebruik'}</a>
            <a className="text-link" href="#keuzeadvies">Keuzeadvies</a>
            <a className="text-link" href="#productvragen">Veelgestelde vragen</a>
          </div>
          {v.also.length > 0 && (
            <div className="mc-pair">
              {v.also.map((x) => (
                <MatchLine item={x} key={x.href} />
              ))}
              {v.also.some((x) => x.style === 'tone') && (
                <small className="mc-tone-note">Dezelfde kleurnaam kan per formule anders uitvallen.</small>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

type Row = SearchPage & { section: string }
export function Filter({ rows, children, all = false }: { rows: Row[]; children: ReactNode; all?: boolean }) {
  const choices = Array.from(new Set(rows.map((i) => i.section)))
  const [type, select] = useSelection('soort', choices)
  const [sort, sortBy] = useState('')
  const [query, search] = useState('')
  const [limit, more] = useState(12)
  const terms = searchTerms(query)
  useEffect(() => more(12), [type, query, sort])
  const cards = Children.toArray(children)
  const amounts = new Map<string, number>()
  for (const [id, product] of Object.entries(priceMap)) {
    const key = '/products/' + variantPhotos[id as keyof typeof variantPhotos]?.[0]
    amounts.set(key, Math.min(amounts.get(key) ?? Infinity, product.price))
  }
  const indices = cards.map((_, i) => i)
  if (sort) indices.sort((a,b) => {
    const left = amounts.get(rows[a].path), right = amounts.get(rows[b].path)
    if (!left || !right) return Number(!left) - Number(!right)
    return sort === 'low' ? left - right : right - left
  })
  const filtered = indices.flatMap<ReactNode>((i) => {
    const card = cards[i]
    const row = rows[i]
    if (!row || (type && row.section !== type)) return []
    const result = terms.length ? findPage(row, terms) : row
    if (!result) return []
    // A precise colour, scent or size goes straight to the matching package.
    // The day cream has only one orderable size, its alternatives are informational.
    if (result.path !== row.path && result.photo && result.photo.startsWith('/ontwerpen/')) {
      const day = result.path.includes('#uitvoeringen')
      // The cream link stays informational even when exactly one design matches.
      const options = day ? (row.options ?? []) : []
      const cream = options.filter((option) => findPage({ ...row, options: [option] }, terms))
      const index = cream.length === 1 ? options.indexOf(cream[0]) : -1
      const variant =
        index >= 0
          ? cream[0].label
          : 'variant' in result && typeof result.variant === 'string'
            ? result.variant
            : ''
      const photo = day
        ? index > 0
          ? result.photo.replace('.webp', '-v' + (index + 1) + '.webp')
          : 'dagcreme-pomp'
        : result.photo
      return [
        <Kaartbeeld
          key={result.path + photo}
          href={result.path}
          photo={photo}
          label={[row.label, variant].filter(Boolean).join(' · ')}
        >
          <div className="mc-line-name">
            <strong>{row.label}</strong>
          </div>
          <small>{variant || (day ? 'Andere uitvoeringen' : 'Productgids')}</small>
          <span className="mc-card-info">
            <span className="mc-look-inside">{day ? 'Bekijk uitvoeringen' : 'Bekijk product'}</span>
          </span>
        </Kaartbeeld>,
      ]
    }
    return [card]
  })
  return (
    <>
      {rows.length > 4 && (
        <div className={'mc-filter' + (all ? ' mc-everything' : '')}>
          {all ? (
            <select aria-label="Filter op categorie" value={type} onChange={(e) => select(e.target.value)}>
              <option value="">Categorie</option>
              {choices.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          ) : (
            <div className="mc-tabrow" role="group" aria-label="Filter op productsoort">
              {['', ...choices].map((s) => (
                <button type="button" key={s} onClick={() => select(s)} aria-pressed={type === s}>
                  {s || 'Alles'}
                </button>
              ))}
            </div>
          )}
          {rows.length > 9 && (
            <input
              type="search"
              aria-label={all ? 'Zoek in de collectie' : 'Zoek in deze categorie'}
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder={all ? 'Zoek product' : 'Zoek in deze categorie'}
              maxLength={70}
              data-private
            />
          )}
        </div>
      )}
      {rows.length > 4 && (
        <div className="ma-sort"><p className="mc-count" role="status">
          {filtered.length} {filtered.length === 1 ? 'product' : 'producten'}
          {(query || type || sort) && (
            <button
              type="button"
              onClick={() => {
                select('')
                search('')
                sortBy('')
              }}
            >
              Wis filters
            </button>
          )}
        </p>
        <select value={sort} aria-label="Sorteer producten" onChange={event => sortBy(event.target.value)}>
          <option value="">Aanbevolen</option>
          <option value="low">Prijs laag naar hoog</option>
          <option value="high">Prijs hoog naar laag</option>
        </select></div>
      )}
      {filtered.length ? (
        <>
          <div className="mc-grid">{all ? filtered.slice(0, limit) : filtered}</div>
          {all && limit < filtered.length && (
            <div className="mc-continue">
              <p>
                {limit} van {filtered.length} producten
              </p>
              <button type="button" className="action" onClick={() => more(limit + 12)}>
                Toon meer producten
              </button>
            </div>
          )}
        </>
      ) : (
        <p>Probeer een andere naam of verwijder je filters.</p>
      )}
    </>
  )
}

// Only additions explicitly chosen here reach the existing Woo form. The cart recalculates every amount.
export function BuildRoutine({ sales, offers }: { sales: boolean; offers: Offers }) {
  const [milk, setMilk] = useState(false),
    [cream, setCream] = useState(false)
  const extras: JellyExtras = milk && cream ? 'both' : milk ? 'milk' : cream ? 'cream' : 'none'
  const { total, saving } = jellyOffer('single', extras)
  const available = sales && canOrder(offers, 'single', extras)
  return (
    <div className="mc-builder" id="ochtendset">
      <div className="mc-build-shot">
        <img
          src={
            '/jelly/' +
            (extras === 'both'
              ? 'routine-set'
              : milk
                ? 'reinigingsmelk'
                : cream
                  ? 'dagcreme-pomp'
                  : 'flacon-en-doos') +
            '.webp'
          }
          loading="lazy"
          width="600"
          height="640"
          alt={
            extras === 'both'
              ? 'Complete ochtendset'
              : milk
                ? 'Reinigingsmelk'
                : cream
                  ? 'Dagcrème'
                  : 'Jelly Serum'
          }
        />
      </div>
      <div>
        <h2>Stel je ochtendset samen</h2>
        {!available && (
          <small className="mc-unavailable">
            {sales ? 'Deze combinatie is niet beschikbaar' : 'Nog niet te bestellen'}
          </small>
        )}
        <div className="mc-line">
          <strong>Jelly Serum · 30 ml</strong>
          <span>€39</span>
        </div>
        <label className="mc-line">
          <input type="checkbox" checked={milk} onChange={(e) => setMilk(e.target.checked)} />
          Reinigingsmelk · 190 ml<span>+ €{PRODUCTS.milk.price}</span>
        </label>
        <label className="mc-line">
          <input type="checkbox" checked={cream} onChange={(e) => setCream(e.target.checked)} />
          Dagcrème · 50 ml<span>+ €{PRODUCTS.cream.price}</span>
        </label>
        {saving > 0 && (
          <div className="mc-line">
            <strong>Setvoordeel</strong>
            <span>− €{saving}</span>
          </div>
        )}
        <p role="status">
          Totaal €{total} ·{' '}
          {saving
            ? 'Bezorging inbegrepen'
            : milk
              ? 'Met dagcrème erbij €' + jellyOffer('single', 'both').total + ' in totaal'
              : cream
                ? 'Met reinigingsmelk erbij €' + jellyOffer('single', 'both').total + ' in totaal'
                : 'Bezorging inbegrepen'}
        </p>
        {available ? (
          <OrderButton sales={sales} pack="single" extras={extras} />
        ) : (
          <Link className="action" href={'/products/jelly-serum?extra=' + extras + '#verkrijgbaar'}>
            Bekijk en bewaar je set
          </Link>
        )}
      </div>
    </div>
  )
}
