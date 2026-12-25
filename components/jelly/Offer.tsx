'use client'

import { deliveryTime } from '@/lib/levertijd'
import { unitPriceText } from '@/lib/eenheidsprijs'
import Pluspunten from '@/components/collectie/Pluspunten'
import { canOrder, type Offers } from '@/lib/offer-state'
import Image from 'next/image'
import Link from 'next/link'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import {
  COMPANIONS,
  companionPath,
  PACKS,
  PRODUCTS,
  ROUTINE_DISCOUNT,
  jellyOffer,
  readSelection,
  swapExtra,
  type JellyPack,
  type JellyExtras,
} from '@/lib/jelly'
import { countStep } from '@/lib/jelly-flow'
import { KeepChoice } from './KeepChoice'
import OrderButton from './OrderButton'
import './koopblok.css'

type Selection = { pack: JellyPack; extras: JellyExtras }
const Pack = createContext<
  Selection & { offers?: Offers; select: (pack: JellyPack, extras: JellyExtras) => void }
>({
  pack: 'single',
  extras: 'none',
  select: () => {},
})

export function OfferProvider({
  initial,
  offers,
  extras,
  children,
}: {
  initial: JellyPack
  offers: Offers
  extras: JellyExtras
  children: ReactNode
}) {
  const [choice, setChoice] = useState<Selection>({ pack: initial, extras })
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(location.search)
      setChoice(readSelection(params.get('set'), params.get('extra')))
    }
    // A cached product page can reopen with a different set in its URL.
    restore()
    window.addEventListener('popstate', restore)
    window.addEventListener('pageshow', restore)
    return () => {
      window.removeEventListener('popstate', restore)
      window.removeEventListener('pageshow', restore)
    }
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
  return <Pack.Provider value={{ ...choice, offers, select }}>{children}</Pack.Provider>
}

export function useOffer() {
  const { pack, extras, offers } = useContext(Pack)
  return { ...jellyOffer(pack, extras), available: canOrder(offers, pack, extras) }
}

function PackSelector() {
  const { pack, extras, select, offers } = useContext(Pack)
  const open = canOrder(offers, 'single', 'none')
  return (
    <fieldset className="pack-selector ma-quantity">
      <legend className="sr-only">Aantal flacons Jelly Serum van 30 ml</legend>
      <div>
        {PACKS.map((id) => {
          const option = jellyOffer(id, extras)
          const unavailable = open && !canOrder(offers, id, extras)
          return (
            <label key={id}>
              <input
                type="radio"
                name="jelly-pack"
                value={id}
                checked={pack === id}
                onChange={() => select(id, extras)}
              />
              <span>{option.bottles}</span>
              <small>{unavailable ? 'Niet beschikbaar' : '€' + option.unit + ' per stuk'}</small>
              <span className="sr-only">Totaal €{option.total}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

function RoutineOptions() {
  const { pack, extras, select, offers } = useContext(Pack)
  const open = canOrder(offers, 'single', 'none')
  const { selected, total } = jellyOffer(pack, extras)
  return (
    <fieldset className="ma-options">
      <legend>
        <span>Optioneel erbij</span>
        <span className={extras === 'both' ? 'ma-with-extras' : undefined}>
          {extras === 'both'
            ? '€' + ROUTINE_DISCOUNT + ' voordeel verwerkt'
            : 'Samen €' + ROUTINE_DISCOUNT + ' voordeel'}
        </span>
      </legend>
      {COMPANIONS.map((id) => {
        const product = PRODUCTS[id]
        const included = selected.includes(id)
        const next = swapExtra(extras, id)
        const after = jellyOffer(pack, next).total
        // This is the change in the full order, including any set discount.
        const increase = after - total
        const unavailable = !included && open && !canOrder(offers, pack, next)
        return (
          <div className="ma-option" key={id}>
            <Link href={companionPath(id, pack, extras)} aria-label={'Bekijk ' + product.name}>
              <Image src={product.image} width={48} height={54} alt="" />
              <span>
                <span>{product.name}</span>
                <small>
                  {product.ml} ml · {product.step.toLocaleLowerCase('nl')}
                </small>
              </span>
            </Link>
            <label>
              <span aria-hidden="true">
                {included ? 'Gekozen' : unavailable ? 'Niet beschikbaar' : '+ €' + increase}
              </span>
              <input
                type="checkbox"
                data-item={id}
                disabled={unavailable}
                name="extra"
                value={id}
                checked={included}
                aria-label={
                  product.name +
                  (included
                    ? ' verwijderen'
                    : unavailable
                      ? ' niet beschikbaar'
                      : ' toevoegen voor €' + increase) +
                  '. Nieuw totaal €' +
                  after
                }
                onChange={() => select(pack, next)}
              />
            </label>
          </div>
        )
      })}
    </fieldset>
  )
}

export function ProductOffer({ sales, reminders }: { sales: boolean; shared: boolean; reminders: boolean }) {
  const { pack, extras, total, contents, perMl, volume, available } = useOffer()
  const open = sales && available
  return (
    <div className="ma-offer">
      <div className="ma-offer-meta">
        <p className="product-unit">
          {volume} · {extras === 'none' ? unitPriceText(total, volume) : '€' + perMl + ' per ml serum'}
        </p>
        {!open && (
          <p className="ma-closed" role="status">
            {sales ? 'Deze combinatie is niet beschikbaar' : 'Bestellen tijdelijk niet beschikbaar'}
          </p>
        )}
      </div>
      <div className="product-heading">
        <h1 id="product-name">Jelly Serum</h1>
        <div className="ma-offer-total" aria-live="polite" aria-atomic="true">
          <span className="sr-only">{contents}. </span>
          <span>{extras === 'none' ? 'Totaal' : 'Setprijs'}</span>
          <strong>€{total}</strong>
        </div>
      </div>
      <p className="product-summary">
        Lichte gel met hyaluronzuur voor <a href="#zo-gebruik-je-het">onder je crème</a>. Bevat parfum.
      </p>
      <Pluspunten slug="jelly-serum" />
      <div className="product-purchase" id="jouw-keuze">
        <PackSelector />
        <RoutineOptions />
        <div data-buy-panel>
          {open ? (
            <>
              <OrderButton sales={sales} pack={pack} extras={extras} priceInSummary />
              <p className="ma-ship">
                <a href="#levering">Inclusief btw en bezorging in Nederland</a>
                <span className="jelly-term" style={{ display: 'block', marginTop: 6 }}>Levertijd: <strong>{deliveryTime}</strong></span>
              </p>
              <KeepChoice pack={pack} extras={extras} reminders={reminders} />
            </>
          ) : (
            <KeepChoice pack={pack} extras={extras} reminders={false} primary />
          )}
        </div>
      </div>
    </div>
  )
}

export function OfferPaymentText({ sales }: { sales: boolean }) {
  const { available } = useOffer()
  return (
    <p id="bezorging">
      De prijs is inclusief btw en standaardbezorging in Nederland.{' '}
      {sales && available
        ? 'Betaal in één keer met iDEAL of achteraf na akkoord van Klarna.'
        : sales
          ? 'Kies een andere combinatie om te bestellen.'
          : 'Controleer de beschikbaarheid later opnieuw.'}
    </p>
  )
}

export function ProductReturn({ sales }: { sales: boolean }) {
  const { contents, available } = useOffer()
  return (
    <aside className="ma-offer-return" data-hide-sticky>
      <p>{contents}</p>
      <a href="#verkrijgbaar" className="text-link">
        {sales && available ? 'Terug naar bestellen' : 'Terug naar mijn keuze'}
      </a>
    </aside>
  )
}
