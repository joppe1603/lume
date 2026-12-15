'use client'

import Link from 'next/link'
import { Children, useEffect, useState, type ReactNode } from 'react'
import type { MatchedChoice, MatchingLink } from '@/lib/collectie'
import { jellyOffer, type JellyExtras } from '@/lib/jelly'
import OrderButton from '@/components/jelly/OrderButton'
import { PackShot } from './Pack'
import { matchesPage, searchTerms, type SearchPage } from '@/lib/page-search'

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
export function VariantSelection({ items, makeup = false }: { items: MatchedChoice[]; makeup?: boolean }) {
  const [id, choose] = useSelection(
    'variant',
    items.map((i) => i.id),
  )
  const v = items.find((x) => x.id === id) || items[0]
  if (!v) return null
  const swatches = makeup && items.length > 1 && items.every((i) => i.swatch)
  const shared = items.every((x) => x.size === v.size)
  return (
    <div className="mc-variants">
      {items.length > 1 && (
        <fieldset>
          <legend>{swatches ? 'Kies je tint' : 'Kies je variant'}</legend>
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
      <div aria-live="polite">
        {swatches && <p className="mc-size">Tint · {v.label}. De kleur op je scherm kan afwijken.</p>}
        {v.size && (
          <p className="mc-size">
            {shared ? 'Inhoud' : 'Gekozen inhoud'} · {v.size}
          </p>
        )}
        {v.ingredients.length > 0 && (
          <details>
            <summary>Uit de ingrediëntenlijst</summary>
            <p>{v.ingredients.join(' · ')}</p>
            <small>Een selectie uit de formule. Controleer altijd het volledige etiket.</small>
          </details>
        )}
        {v.inside.length > 0 && (
          <div className="mc-parts">
            <h2>In deze set</h2>
            {v.inside.map((x) => (
              <MatchLine key={x.href} item={x} />
            ))}
          </div>
        )}
        {v.also.length > 0 && (
          <div className="mc-pair">
            {v.also.map((x) => (
              <MatchLine key={x.href} item={x} />
            ))}
            {v.also.some((x) => x.style === 'tone') && (
              <small className="mc-tone-note">
                Bij een andere formule kan dezelfde kleurnaam anders uitvallen.
              </small>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

type Row = SearchPage & { section: string }
export function Filter({ rows, children }: { rows: Row[]; children: ReactNode }) {
  const choices = Array.from(new Set(rows.map((i) => i.section)))
  const [type, select] = useSelection('soort', choices)
  const [query, search] = useState('')
  const terms = searchTerms(query)
  const cards = Children.toArray(children)
  const filtered = cards.filter(
    (_, i) => rows[i] && (!type || rows[i].section === type) && matchesPage(rows[i], terms),
  )
  return (
    <>
      {rows.length > 4 && (
        <div className="mc-filter">
          <div className="mc-tabrow" role="group" aria-label="Filter op productsoort">
            {['', ...choices].map((s) => (
              <button type="button" key={s} onClick={() => select(s)} aria-pressed={type === s}>
                {s || 'Alles'}
              </button>
            ))}
          </div>
          {rows.length > 9 && (
            <input
              type="search"
              aria-label="Zoek in deze categorie"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="Zoek in deze categorie"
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
        <div className="mc-grid">{filtered}</div>
      ) : (
        <p>Probeer een andere naam of verwijder je filters.</p>
      )}
    </>
  )
}

// Only additions explicitly chosen here reach the existing Woo form. The cart recalculates every amount.
export function BuildRoutine({ sales }: { sales: boolean }) {
  const [milk, setMilk] = useState(false),
    [cream, setCream] = useState(false)
  const extras: JellyExtras = milk && cream ? 'both' : milk ? 'milk' : cream ? 'cream' : 'none'
  const { total, saving } = jellyOffer('single', extras)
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
        <div className="mc-line">
          <strong>Jelly Serum · 30 ml</strong>
          <span>€52</span>
        </div>
        <label className="mc-line">
          <input type="checkbox" checked={milk} onChange={(e) => setMilk(e.target.checked)} />
          Reinigingsmelk · 190 ml<span>+ €{milk && cream ? 24 : 26}</span>
        </label>
        <label className="mc-line">
          <input type="checkbox" checked={cream} onChange={(e) => setCream(e.target.checked)} />
          Dagcrème · 50 ml<span>+ €{milk && cream ? 34 : 36}</span>
        </label>
        <p role="status">
          Totaal €{total} ·{' '}
          {saving
            ? '€' + saving + ' setvoordeel'
            : milk
              ? 'Met dagcrème erbij €110 in totaal'
              : cream
                ? 'Met reinigingsmelk erbij €110 in totaal'
                : 'Bezorging inbegrepen'}
        </p>
        {sales ? (
          <OrderButton sales={sales} pack="single" extras={extras} />
        ) : (
          <Link className="action" href={'/products/jelly-serum?extra=' + extras + '#verkrijgbaar'}>
            Bekijk je keuze
          </Link>
        )}
      </div>
    </div>
  )
}
