'use client'

import Image from 'next/image'
import Link from 'next/link'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import {
  COMPANIONS,
  companionPath,
  PACKS,
  PRODUCTS,
  jellyOffer,
  readSelection,
  swapExtra,
  type JellyPack,
  type JellyExtras,
} from '@/lib/jelly'
import { countStep } from '@/lib/jelly-flow'
import { KeepChoice } from './KeepChoice'
import OrderButton from './OrderButton'
import { Plus, Check } from '@/components/mauyi/icons'

type Selection = { pack: JellyPack; extras: JellyExtras }
const Pack = createContext<Selection & { select: (pack: JellyPack, extras: JellyExtras) => void }>({
  pack: 'single',
  extras: 'none',
  select: () => {},
})

export function OfferProvider({
  initial,
  extras,
  children,
}: {
  initial: JellyPack
  extras: JellyExtras
  children: ReactNode
}) {
  const [choice, setChoice] = useState<Selection>({ pack: initial, extras })
  useEffect(() => {
    setChoice({ pack: initial, extras })
    function restore() {
      const params = new URLSearchParams(location.search)
      setChoice(readSelection(params.get('set'), params.get('extra')))
    }
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [initial, extras])

  function select(pack: JellyPack, extras: JellyExtras) {
    setChoice({ pack, extras })
    if (pack !== choice.pack && pack !== 'single') countStep(pack)
    if (extras !== choice.extras && extras !== 'none') countStep(extras)
    const url = new URL(location.href)
    if (pack === 'single') url.searchParams.delete('set')
    else url.searchParams.set('set', pack)
    if (extras === 'none') url.searchParams.delete('extra')
    else url.searchParams.set('extra', extras)
    window.history.replaceState(window.history.state, '', url.href)
  }
  return <Pack.Provider value={{ ...choice, select }}>{children}</Pack.Provider>
}

export function useOffer() {
  const { pack, extras } = useContext(Pack)
  return jellyOffer(pack, extras)
}

function PackSelector() {
  const { pack, extras, select } = useContext(Pack)
  return (
    <fieldset className="pack-selector">
      <legend className="sr-only">Aantal flacons</legend>
      <div>
        {PACKS.map((id) => {
          const item = jellyOffer(id)
          return (
            <label key={id}>
              <input
                type="radio"
                name="jelly-pack"
                value={id}
                checked={pack === id}
                onChange={() => select(id, extras)}
              />
              <span>{item.bottles}</span>
              <small>{id === 'single' ? '€52' : '€' + item.unit + ' per stuk'}</small>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

function SetSelector() {
  const { pack, extras, select } = useContext(Pack)
  const solo = jellyOffer(pack)
  const complete = jellyOffer(pack, 'both')
  const rows: { id: JellyExtras; title: string; detail: string; price: number }[] = [
    { id: 'none', title: 'Alleen serum', detail: 'Met je eigen reiniger en crème', price: solo.total },
    { id: 'both', title: 'Ochtendset', detail: 'Met reinigingsmelk en dagcrème', price: complete.total },
  ]
  if (extras === 'milk' || extras === 'cream')
    rows.splice(1, 0, {
      id: extras,
      title: 'Met ' + PRODUCTS[extras].name.toLowerCase(),
      detail: extras === 'milk' ? 'Je gebruikt je eigen crème' : 'Je gebruikt je eigen reiniger',
      price: jellyOffer(pack, extras).total,
    })
  return (
    <fieldset className="ma-sets">
      <legend className="sr-only">Welke combinatie wil je?</legend>
      {rows.map((row) => (
        <label key={row.id}>
          <input
            type="radio"
            name="jelly-combination"
            checked={row.id === extras}
            value={row.id}
            onChange={() => select(pack, row.id)}
          />
          <span>
            <strong>{row.title}</strong>
            <small>{row.detail}</small>
          </span>
          <span className="ma-set-price">€{row.price}</span>
        </label>
      ))}
    </fieldset>
  )
}

function RoutineSelector() {
  const { pack, extras, select } = useContext(Pack)
  const { selected, total, extraCost } = jellyOffer(pack, extras)
  const all = jellyOffer(pack, 'both')
  const [open, setOpen] = useState(false)
  return (
    <div className="routine-selector">
      <button
        className="routine-trigger"
        type="button"
        aria-expanded={open}
        aria-controls="routine-choice"
        onClick={() => setOpen(!open)}
      >
        <span className="routine-photo-pair">
          {COMPANIONS.map((id) => (
            <Image key={id} src={PRODUCTS[id].image} alt="" width={37} height={50} />
          ))}
        </span>
        <span>
          <strong>
            {selected.length
              ? selected.map((id) => PRODUCTS[id].name).join(' + ')
              : 'Liever één product erbij?'}
          </strong>
          <small>
            {selected.length
              ? '+ €' + extraCost + ' · Keuze aanpassen'
              : 'Reinigingsmelk €26 of dagcrème €36'}
          </small>
        </span>
        <Plus size={19} />
      </button>
      <div id="routine-choice" hidden={!open}>
        <p>Beide producten bevatten parfum.</p>
        {COMPANIONS.map((id) => {
          const product = PRODUCTS[id]
          const included = selected.includes(id)
          const next = swapExtra(extras, id)
          const after = jellyOffer(pack, next).total
          const amount = included ? product.price - (extras === 'both' ? 2 : 0) : after - total
          return (
            <div key={id} className="routine-option" data-chosen={included}>
              <Link href={companionPath(id, pack, extras)} aria-label={'Bekijk ' + product.name}>
                <Image src={product.image} width={78} height={104} alt="" />
              </Link>
              <div>
                <Link href={companionPath(id, pack, extras)}>{product.name}</Link>
                <small>
                  {product.step} · {product.ml} ml
                </small>
                <small>
                  {included ? 'Zonder dit product €' : 'Nieuw totaal €'}
                  {after}
                </small>
              </div>
              <button
                type="button"
                data-item={id}
                aria-pressed={included}
                onClick={() => select(pack, next)}
                aria-label={
                  included
                    ? 'Verwijder ' + product.name + '. Nieuw totaal €' + after
                    : 'Voeg ' + product.name + ' toe voor €' + amount + '. Nieuw totaal €' + after
                }
              >
                <span>
                  {included && <Check size={15} />}
                  {included ? '€' : '+ €'}
                  {amount}
                </span>
                <span>{included ? 'Verwijderen' : 'Toevoegen'}</span>
              </button>
            </div>
          )
        })}
        {extras === 'none' && (
          <button className="routine-pair" type="button" onClick={() => select(pack, 'both')}>
            Voeg beide toe voor €{all.extraCost} · totaal €{all.total}
          </button>
        )}
        <p className="routine-price-note">
          {extras === 'both'
            ? '€4 setvoordeel verrekend. Bij het weghalen van een product vervalt dit voordeel.'
            : 'Samen €58 in plaats van €62. Je krijgt €4 setvoordeel.'}
        </p>
      </div>
    </div>
  )
}

export function ProductOffer({ sales, reminders }: { sales: boolean; shared: boolean; reminders: boolean }) {
  const { pack, extras, total, contents, perMl, volume } = useOffer()
  return (
    <>
      <a className="ma-sequence" href="#zo-gebruik-je-het">
        Stap 2 van 3 · Tussen reiniging en crème
      </a>
      <div className="product-heading">
        <h1 id="product-name">Jelly Serum</h1>
        <strong aria-live="polite" aria-atomic="true">
          <span className="sr-only">{contents} voor </span>€{total}
        </strong>
      </div>
      <p className="product-unit">
        {volume} · €{perMl} per ml{extras !== 'none' ? ' serum' : ''}
      </p>
      <p className="product-summary">Een lichte gel met hyaluronzuur en glycerine. Bevat parfum.</p>
      <div className="product-purchase">
        <PackSelector />
        <SetSelector />
        <div data-buy-panel id="jouw-keuze">
          {extras === 'both' && <p className="ma-with-extras">€4 voordeel op de twee extra’s samen.</p>}
          <OrderButton sales={sales} pack={pack} extras={extras} closedProduct />
          <p className="ma-ship">
            <a href="#levering">Bezorging inbegrepen</a> · 14 dagen bedenktijd
          </p>
        </div>
        <RoutineSelector />
        <details className="ma-save-more">
          <summary>Keuze bewaren</summary>
          <KeepChoice pack={pack} extras={extras} reminders={sales && reminders} />
        </details>
      </div>
    </>
  )
}

export function OfferPaymentText({ sales }: { sales: boolean }) {
  const { total } = useOffer()
  return (
    <p id="bezorging">
      €{total} inclusief btw en standaardbezorging in Nederland.{' '}
      {sales
        ? 'Betaal in één keer met iDEAL of achteraf na akkoord van Billink.'
        : 'Bestellen is tijdelijk niet mogelijk.'}
    </p>
  )
}

export function ProductReturn({ sales }: { sales: boolean }) {
  const { contents, pack, extras } = useOffer()
  if (!sales) return null
  return (
    <aside className="product-return" data-hide-sticky>
      <div>
        <h2>{contents}</h2>
        <a href="#verkrijgbaar" className="text-link">
          Keuze aanpassen
        </a>
      </div>
      <OrderButton sales={sales} pack={pack} extras={extras} compact />
    </aside>
  )
}
