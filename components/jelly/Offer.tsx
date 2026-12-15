'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { JELLY_DUO, JELLY_PRICE, JELLY_SAVING, type JellyPack, jellyOffer } from '@/lib/jelly'
import { countStep } from '@/lib/jelly-flow'
import { EntrySource, InterestForm } from './Forms'
import { ShareDuo } from './Share'
import { Plus } from '@/components/mauyi/icons'

const Pack = createContext<{ pack: JellyPack; select: (pack: JellyPack) => void }>({
  pack: 'single',
  select: () => {},
})

export function OfferProvider({ initial, children }: { initial: JellyPack; children: ReactNode }) {
  const [pack, setPack] = useState(initial)

  useEffect(() => {
    setPack(initial)
  }, [initial])

  function select(next: JellyPack) {
    setPack(next)
    if (next === 'duo') countStep('duo')
    const url = new URL(location.href)
    if (next === 'duo') url.searchParams.set('set', 'duo')
    else url.searchParams.delete('set')
    window.history.replaceState(window.history.state, '', url.href)
  }

  return <Pack.Provider value={{ pack, select }}>{children}</Pack.Provider>
}

export function useOffer() {
  const { pack } = useContext(Pack)
  return jellyOffer(pack)
}

function PackSelector() {
  const { pack, select } = useContext(Pack)
  return (
    <fieldset className="pack-selector" aria-describedby="pack-saving">
      <legend>Kies je aantal</legend>
      <div>
        <label>
          <input
            type="radio"
            name="jelly-pack"
            value="single"
            checked={pack === 'single'}
            onChange={() => select('single')}
          />
          <span>
            1 flacon <small>30 ml</small>
          </span>
          <b>€{JELLY_PRICE}</b>
        </label>
        <label>
          <input
            type="radio"
            name="jelly-pack"
            value="duo"
            checked={pack === 'duo'}
            onChange={() => select('duo')}
          />
          <span>
            2 flacons <small>2 × 30 ml · €{JELLY_DUO / 2} per flacon</small>
          </span>
          <b>€{JELLY_DUO}</b>
        </label>
      </div>
      <p id="pack-saving">
        Met het duo bespaar je €{JELLY_SAVING} tegenover twee losse flacons. Eén bestelling, één bezorgadres.
      </p>
    </fieldset>
  )
}

function PaymentChoice({ sales }: { sales: boolean }) {
  const { pack, total, half, duo } = useOffer()
  return (
    <form
      className="payment-choice"
      action="/kassa/start"
      method="post"
      onSubmit={() => {
        if (sales) countStep('checkout')
      }}
    >
      <EntrySource />
      <input type="hidden" name="pack" value={pack} />
      <fieldset>
        <legend>Hoe wil je betalen?</legend>
        <label>
          <input type="radio" name="plan" value="deposit" defaultChecked />
          <span>
            €{half} bij je bestelling <small>De overige €{half} betaal je na levering.</small>
          </span>
        </label>
        <label>
          <input type="radio" name="plan" value="full" />
          <span>
            €{total} in één keer <small>Je betaalt direct het hele bedrag.</small>
          </span>
        </label>
      </fieldset>
      <button className="action" type="submit">
        {sales ? 'Verder naar afrekenen' : 'Open de testcheckout'}
      </button>
      <p>
        {duo ? '2 flacons' : '1 flacon'} · Totaal €{total} inclusief bezorging in Nederland
      </p>
    </form>
  )
}

export function ProductOffer({ sales, shared }: { sales: boolean; shared: boolean }) {
  const { pack, duo, total, perMl, volume } = useOffer()
  return (
    <>
      <div className="product-heading">
        <h1 id="product-name">Jelly Serum</h1>
        <strong aria-live="polite" aria-atomic="true">
          <span className="sr-only">{duo ? 'Twee flacons voor ' : 'Eén flacon voor '}</span>€{total}
        </strong>
      </div>
      <p className="product-unit">
        {volume} &nbsp; / &nbsp; €{perMl} per ml
      </p>
      <p className="product-summary">
        {duo && shared
          ? 'Samen bestellen? Dan hebben jullie ieder een flacon voor €47. Eén van jullie betaalt en ontvangt beide flacons.'
          : 'Een lichte gel voor onder je crème. Hyaluronzuur, glycerine en Sodium PCA helpen je huid vocht vast te houden.'}
      </p>
      <p className="product-delivery">Inclusief btw en bezorging in Nederland</p>
      <div className="product-purchase">
        <PackSelector />
        <div data-buy-panel>
          {sales ? (
            <PaymentChoice sales />
          ) : (
            <>
              <h2>Binnenkort verkrijgbaar</h2>
              <InterestForm
                intro="Je krijgt één e-mail zodra je kunt bestellen. Je zit nergens aan vast."
                pack={pack}
              />
              <details className="ma-preview-buy" id="proefbestelling">
                <summary>
                  Probeer de checkout met testgegevens
                  <Plus />
                </summary>
                <p>Deze proef gebruikt testgegevens. Er wordt niets afgeschreven of verzonden.</p>
                <PaymentChoice sales={false} />
              </details>
            </>
          )}
        </div>
        {duo && <ShareDuo label={shared ? 'Deel het duo' : 'Vraag iemand om samen te bestellen'} />}
      </div>
    </>
  )
}

export function OfferPaymentText({ sales }: { sales: boolean }) {
  const { half, total, duo } = useOffer()
  return (
    <p id="bezorging">
      {sales ? 'Je kunt' : 'Zodra de verkoop begint kun je'} voor {duo ? 'het duo' : 'één flacon'} €{half} bij
      je bestelling en €{half} na levering betalen, of €{total} in één keer.
    </p>
  )
}

export function ProductReturn({ sales }: { sales: boolean }) {
  const { volume, total, duo } = useOffer()
  return (
    <aside className="product-return" data-hide-sticky>
      <div>
        <h2>Jelly Serum{duo && ' voor twee'}</h2>
        <p>
          €{total} voor {volume}, inclusief bezorging in Nederland
        </p>
      </div>
      <a className="action" href="#verkrijgbaar">
        {sales ? 'Kies je betaling' : 'Mail me bij de lancering'}
      </a>
    </aside>
  )
}
