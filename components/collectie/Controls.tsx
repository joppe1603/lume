'use client'

import Link from 'next/link'
import { Children, useEffect, useState, useRef, type ReactNode, type CSSProperties } from 'react'
import type { MatchedChoice, MatchingLink } from '@/lib/collectie'
import { jellyOffer, PRODUCTS, type JellyExtras } from '@/lib/jelly'
import OrderButton from '@/components/jelly/OrderButton'
import { PackShot } from './Pack'
import { SaveFavourite } from './Favourites'
import { canOrder, type Offers } from '@/lib/offer-state'
import { Close, Plus } from '@/components/mauyi/icons'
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
  items: Item[]
  name: string
  path: string
  group: string
  introduction: string
  sectionName: string
  sectionUrl: string
  question?: { question: string; answer: string }
  topic?: { href: string; title: string }
}

function Gallery({
  photo,
  name,
  label,
  inside,
}: {
  photo: string
  name: string
  label: string
  inside: MatchingLink[]
}) {
  const [detail, choose] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)
  const parts = inside.length > 0
  const alternate = parts ? 'In de set' : 'Etiket'
  return (
    <div className="mc-photos">
      <button
        style={{ '--mc-blur': `url("${photo}")` } as CSSProperties}
        className={'mc-zoom' + (detail && !parts ? ' mc-enlarge' : '')}
        type="button"
        onClick={() => modal.current?.showModal()}
        aria-label={'Vergroot het ontwerp van ' + name}
      >
        {parts && detail ? (
          <span className="mc-inbox">
            {inside.map((line) => (
              <PackShot key={line.href} photo={line.photo} name={line.name} />
            ))}
          </span>
        ) : (
          <PackShot name={name + (label ? ' · ' + label : '')} eager photo={photo} />
        )}
        <span className="mc-glass" aria-hidden="true">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.55"
          >
            <circle cx="10" cy="10" r="7.5" />
            <path d="M15.5 15.5 22 22M6 10h8m-4-4v8" />
          </svg>
        </span>
      </button>
      <div role="group" aria-label="Productbeeld">
        <button type="button" aria-pressed={!detail} onClick={() => choose(false)}>
          Verpakking
        </button>
        <button type="button" aria-pressed={detail} onClick={() => choose(true)}>
          {alternate}
        </button>
      </div>
      <dialog
        className="mc-viewer"
        ref={modal}
        aria-label={'Verpakkingsontwerp voor ' + name}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close()
        }}
      >
        <button type="button" aria-label="Vergroting sluiten" onClick={() => modal.current?.close()}>
          <Close />
        </button>
        {parts && detail ? (
          <span className="mc-inbox">
            {inside.map((line) => (
              <PackShot key={line.href} photo={line.photo} name={line.name} />
            ))}
          </span>
        ) : (
          <img src={photo} loading="lazy" alt={'Ontwerp van ' + name} />
        )}
        <p>
          {name}
          {label ? ' · ' + label : ''} · Ontwerp
        </p>
      </dialog>
    </div>
  )
}

export function VariantSelection({
  items,
  name,
  path,
  introduction,
  group,
  sectionName,
  sectionUrl,
  question,
  topic,
}: DetailProps) {
  const [id, choose] = useSelection(
    'variant',
    items.map((i) => i.id),
  )
  const v = items.find((i) => i.id === id) || items[0]
  if (!v) return null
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
      <Gallery photo={v.picture} name={name} label={multiple ? v.label : v.size} inside={v.inside} />
      <div className="mc-sheet">
        <div className="mc-meta">
          <Link href={sectionUrl}>{sectionName}</Link>
          <span>Ontwerp · Nog niet te bestellen</span>
        </div>
        <h1 id="product-heading">{name}</h1>
        <p className="mc-open">{introduction}</p>
        <div className="mc-variants">
          {multiple && (
            <fieldset>
              <legend>{swatches ? 'Kies je tint' : label}</legend>
              <div className={swatches ? 'mc-swatches' : undefined}>
                {items.map((x) => (
                  <label key={x.id} className={x === v ? 'picked' : ''}>
                    <input
                      type="radio"
                      name="variant"
                      value={x.id}
                      checked={x === v}
                      onChange={() => choose(x === items[0] ? '' : x.id)}
                    />
                    {x.swatch && (
                      <span aria-hidden="true" className="mc-dot" style={{ backgroundColor: x.swatch }} />
                    )}
                    <span>{x.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {description && (
            <p className="mc-size" aria-live="polite">
              {description}
            </p>
          )}
          {swatches && <small>De tint op je scherm kan afwijken.</small>}
          <SaveFavourite name={name} path={chosenPath} />
          {v.inside.length > 0 && (
            <div className="mc-parts">
              <h2>In deze set</h2>
              {v.inside.map((x) => (
                <MatchLine item={x} key={x.href} />
              ))}
            </div>
          )}
          <div className="mc-questions">
            {question && (
              <details>
                <summary>
                  {question.question}
                  <Plus size={18} />
                </summary>
                <p>{question.answer}</p>
              </details>
            )}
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
            <details>
              <summary>
                Kan ik {group === 'sets' ? 'deze set' : 'dit product'} bestellen?
                <Plus size={18} />
              </summary>
              <p>
                Dit is een ontwerp voor de collectie. De verpakking kan nog veranderen. Je kunt je keuze
                bewaren en vergelijken.
              </p>
              <Link href="/community" className="text-link">
                Vraag ons naar {name}
              </Link>
            </details>
          </div>
          <div className="mc-help-links">
            <a className="text-link" href="#keuzeadvies">
              Gebruik en keuzeadvies
            </a>
            {topic && (
              <Link className="text-link" href={topic.href}>
                {topic.title}
              </Link>
            )}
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
  const [query, search] = useState('')
  const [limit, more] = useState(12)
  const terms = searchTerms(query)
  useEffect(() => more(12), [type, query])
  const cards = Children.toArray(children)
  const filtered = cards.flatMap<ReactNode>((card, i) => {
    const row = rows[i]
    if (!row || (type && row.section !== type)) return []
    const result = terms.length ? findPage(row, terms) : row
    if (!result) return []
    // A precise colour, scent or size goes straight to the matching package.
    // The day cream has only one orderable size, its alternatives are informational.
    if (result.path !== row.path && result.photo && result.photo.startsWith('/ontwerpen/')) {
      const day = result.path.includes('#uitvoeringen')
      return [
        <Link key={result.path} className="mc-product" href={result.path} prefetch={false}>
          <PackShot photo={day ? 'dagcreme-pomp' : result.photo} />
          <div className="mc-line-name">
            <strong>{row.label}</strong>
          </div>
          <small>
            {day
              ? 'Andere uitvoeringen'
              : 'variant' in result && typeof result.variant === 'string'
                ? result.variant
                : 'Productgids'}
          </small>
          <span className="mc-card-info">
            <span className="mc-look-inside">{day ? 'Bekijk uitvoeringen' : 'Bekijk gids'}</span>
          </span>
        </Link>,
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
        <p className="mc-count" role="status">
          {filtered.length} {filtered.length === 1 ? 'product' : 'producten'}
          {(query || type) && (
            <button
              type="button"
              onClick={() => {
                select('')
                search('')
              }}
            >
              Wis filters
            </button>
          )}
        </p>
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
          <span>€52</span>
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
