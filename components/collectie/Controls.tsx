'use client'

import { SITE_URL } from '@/lib/site-metadata'
import { countStep } from '@/lib/jelly-flow'
import priceMap from '@/lib/collectie/keuzeprijzen.json'
import { unitPriceText } from '@/lib/eenheidsprijs'
import { Choice as ProductChoice, useOfferList } from './ProductChoice'
import BasisTip from '@/components/startactie/BasisTip'
import Pluspunten from '@/components/collectie/Pluspunten'
import Link from 'next/link'
import { Children, useEffect, useState, type ReactNode } from 'react'
import type { MatchedChoice, MatchingLink } from '@/lib/collectie'
import type { FullList } from '@/lib/collectie/inci'
import { PackShot } from './Pack'
import { Kaartbeeld } from './Kaartbeeld'
import { SaveFavourite } from './Favourites'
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
  box: 'Bekijk de setgids',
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
function ProductShare({ path, name }: { path: string; name: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  useEffect(() => {
    if (status !== 'copied') return
    const timer = window.setTimeout(() => setStatus('idle'), 3000)
    return () => window.clearTimeout(timer)
  }, [status])
  // Only share the catalog path and selected variant, never the incoming query.
  const link = new URL(path, SITE_URL)
  link.searchParams.set('via', 'gedeeld')
  async function share() {
    setStatus('idle')
    if (navigator.share) {
      try {
        await navigator.share({ title: name + ' · MAUYI', url: link.href })
        countStep('share')
        return
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(link.href)
      setStatus('copied')
      countStep('share')
    } catch {
      setStatus('manual')
    }
  }
  return <>
    <button className="mc-share" type="button" onClick={share} aria-label={'Deel ' + name}>
      <svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
        <path d="M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2" />
      </svg>
      Delen
    </button>
    <output className="mc-shared">{status === 'copied' ? 'Link gekopieerd' : ''}</output>
    {status === 'manual' && <input className="mc-share-url" aria-label="Kopieer de productlink" readOnly value={link.href} onFocus={e => e.currentTarget.select()} onClick={e => e.currentTarget.select()} />}
  </>
}

type Item = MatchedChoice & { picture: string; full: FullList[] }
type DetailProps = {
  ingredientLinks: { href: string; question: string }[]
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
  ingredientLinks,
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
  useEffect(() => {
    function showIngredients() {
      if (window.location.hash !== '#ingredienten') return
      const section = document.getElementById('ingredienten')
      if (!(section instanceof HTMLDetailsElement)) return
      section.open = true
      section.scrollIntoView({ block: 'start', behavior: 'instant' })
      section.querySelector('summary')?.focus({ preventScroll: true })
    }
    showIngredients()
    window.addEventListener('hashchange', showIngredients)
    return () => window.removeEventListener('hashchange', showIngredients)
  }, [path])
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
        label={multiple ? v.label : v.packSize ? 'zakje van ' + v.size + ' uit set van ' + v.packSize : v.size}
        inside={v.inside}
      />
      <div className="mc-sheet">
        <div className="mc-meta">
          <Link prefetch={false} href={sectionUrl}>{sectionName}</Link>
          <span>{option?.size || v.packSize || v.size}{perUnit && ' · ' + perUnit}</span>
          {option && <ProductShare key={chosenPath} path={chosenPath} name={name} />}
        </div>
        <div className="ma-title-row"><h1 id="product-heading">{name}</h1>
          {option && <strong>€{option.price}</strong>}
        </div>
        <p className="mc-open">{summaries[path.split('/').pop() || ''] || introduction.split(/(?<=[.!?]) /)[0]}</p>
        <Pluspunten slug={path.split('/').pop() || ''} />
        <div className="mc-variants">
          {swatches ? (
            <Tintkeuze items={items} active={v} choose={choose} canBuy={canBuy} settled={offers.settled} failed={offers.failed} />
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
          {option ? <><ProductChoice key={v.id} variant={v.id} offers={offers} />{canBuy(v.id) && <BasisTip variant={v.id} price={option.price} />}</> : (
            <>
              {v.inside.length ? (
                <div className="mc-guide-cta">
                  <p>Deze combinatie is een cadeau-idee. Kies zelf welke onderdelen je los wilt bestellen.</p>
                  <a className="action" href="#gebruik">Bekijk de losse producten</a>
                </div>
              ) : (
                <div className="mc-guide-cta" role="status">
                  <p>{Object.hasOwn(priceMap, v.id)
                    ? 'De actuele prijs of beschikbaarheid van deze uitvoering is niet bevestigd.'
                    : multiple
                      ? 'Deze uitvoering is niet los te koop. Kies een andere uitvoering of vergelijk de collectie.'
                      : 'Dit is een productgids. Je kunt dit product niet los bestellen.'}</p>
                  <Link className="text-link" prefetch={false} href={sectionUrl}>Vergelijk {sectionName.toLocaleLowerCase('nl')}</Link>
                </div>
              )}
              <SaveFavourite name={name} path={chosenPath} />
            </>
          )}
          <div className="mc-questions">
            {(v.ingredients.length > 0 || v.full.length > 0) && (
              <details id="ingredienten">
                <summary>
                  {group === 'huis' ? 'Geurstoffen' : 'Welke ingrediënten zitten erin?'}
                  <Plus size={18} />
                </summary>
                {v.ingredients.length > 0 && <p>{v.full.length > 0 && 'Onder meer: '}{v.ingredients.join(' · ')}</p>}
                {v.full.length > 0 && (
                  <div className="mc-inci">
                    {group !== 'huis' && <h2>{v.full.length > 1 ? 'Volledige lijst per product' : 'Volledige ingrediëntenlijst'}</h2>}
                    {v.full.map((list) => (
                      <div key={list.id}>
                        {list.title && <h3>{list.title}</h3>}
                        <p lang="en" translate="no">{list.text}.</p>
                      </div>
                    ))}
                  </div>
                )}
                <small>
                  {v.full.length > 0
                    ? 'Gegevens van de producent. Een formule kan wijzigen, dus het etiket op je verpakking is leidend.'
                    : 'Een selectie voor deze uitvoering. Controleer voor gebruik het volledige etiket.'}
                </small>
                {ingredientLinks.map(({ href, question }) => (
                  <Link key={href} href={href} className="text-link" prefetch={false}>{question}</Link>
                ))}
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

type Row = SearchPage & { section: string; cardPrice?: number }
export function Filter({ rows, children, all = false }: { rows: Row[]; children: ReactNode; all?: boolean }) {
  const choices = Array.from(new Set(rows.map((i) => i.section)))
  const [type, select] = useSelection('soort', choices)
  const [sort, sortBy] = useState('')
  const [query, search] = useState('')
  const [limit, more] = useState(12)
  const terms = searchTerms(query)
  // A budget applies to the actual card shown, including an exact search variant.
  const ranges = [25, 30, 35, 40].filter((max, i, all) =>
    rows.some(r => r.cardPrice && r.cardPrice > (all[i-1] ?? 0) && r.cardPrice <= max) &&
    rows.some(r => r.cardPrice && r.cardPrice > max)
  ).map(String)
  const [cap, setCap] = useSelection('tot', ranges)
  useEffect(() => more(12), [type, query, sort, cap])
  const priced = rows.some((row) => row.cardPrice !== undefined)
  const cards = Children.toArray(children)
  const matches = rows.flatMap((row, i) => {
    if (type && row.section !== type) return []
    const result = terms.length ? findPage(row, terms) : row
    if (!result) return []
    const custom = result.path !== row.path && result.photo?.startsWith('/ontwerpen/')
    const exact = custom ? row.options?.find(o => row.path + '?variant=' + encodeURIComponent(o.id) === result.path) : undefined
    const offer = exact && Object.hasOwn(priceMap, exact.id) ? priceMap[exact.id as keyof typeof priceMap] : undefined
    const amount = custom ? offer?.price : row.cardPrice
    if (cap && (!amount || amount > Number(cap))) return []
    return [{ card: cards[i], row, result, exact, offer, amount }]
  })
  if (sort) matches.sort(({ amount: left }, { amount: right }) => {
    if (!left || !right) return Number(!left) - Number(!right)
    return sort === 'low' ? left - right : right - left
  })
  // Keep the photo grid short. The text view is also usable before hydration.
  const list = all ? matches.slice() : []
  if (!sort) list.sort((a, b) => a.row.label.localeCompare(b.row.label, 'nl'))
  const filtered = matches.flatMap<ReactNode>(({ card, row, result, exact, offer }) => {
    // A precise colour, scent or size goes straight to the matching package.
    if (result.path !== row.path && result.photo?.startsWith('/ontwerpen/')) {
      const variant = exact?.label ?? ''
      const photo = result.photo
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
          <small>{variant || row.size || 'Bekijk uitvoering'}</small>
          <span className="mc-card-info">
            {offer && <span>€{offer.price}<small style={{ display: 'block', fontWeight: 400, fontSize: '0.83em', margin: '2px 0 0' }}>{unitPriceText(offer.price, offer.size)}</small></span>}
            <span className="mc-look-inside">{offer ? 'Bekijk product' : 'Bekijk de gids'}</span>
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
          {filtered.length} {priced ? (filtered.length === 1 ? 'product' : 'producten') : (filtered.length === 1 ? 'gids' : 'gidsen')}
          {(query || type || sort || cap) && (
            <button
              type="button"
              onClick={() => {
                select('')
                search('')
                sortBy('')
                setCap('')
              }}
            >
              Wis filters
            </button>
          )}
        </p>
        {priced && <div className="ma-prices">
        {ranges.length > 0 && <select value={cap} aria-label="Maximale prijs per product" onChange={event => setCap(event.target.value)}>
          <option value="">Alle prijzen</option>
          {ranges.map(value => <option key={value} value={value}>Max. €{value}</option>)}
        </select>}
        <select value={sort} aria-label="Sorteer producten" onChange={event => sortBy(event.target.value)}>
          <option value="">Aanbevolen</option>
          <option value="low">Prijs laag naar hoog</option>
          <option value="high">Prijs hoog naar laag</option>
        </select></div>}</div>
      )}
      {filtered.length ? (
        <>
          {all && (
            <details className="mc-catalogue">
              <summary>
                <span>{sort ? 'Bekijk als prijslijst' : 'Bekijk als lijst van A tot Z'}</span>
                <span>Terug naar foto’s</span>
              </summary>
              <ul>
                {list.map(({ row, result, exact, amount }) => {
                  const first = exact ?? row.options?.find(o => Object.hasOwn(priceMap, o.id))
                  const detail = Array.from(new Set([
                    row.section, ...(first?.label.split(' · ') ?? []), first?.size || row.size,
                  ].filter(Boolean))).join(' · ')
                  return (
                    <li key={row.path}>
                      <Link href={result.path} prefetch={false}>
                        <span>{row.label}<small>{detail}</small></span>
                        {amount && <strong>€{amount.toLocaleString('nl-NL')}</strong>}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </details>
          )}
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
        <p>{cap ? <>Geen match binnen je budget. <button className="text-link" type="button" onClick={() => setCap('')}>Bekijk alle prijzen</button></> : 'Probeer een andere naam of verwijder je filters.'}</p>
      )}
    </>
  )
}
