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
import { EntrySource, InterestForm } from './Forms'
import { ShareDuo } from './Share'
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
  const offer = jellyOffer(pack, extras)
  const hint = offer.trio
    ? '€24 minder dan drie losse flacons.'
    : offer.duo
      ? '€10 minder dan twee losse flacons.'
      : 'Een tweede flacon kost €42 extra.'
  return (
    <fieldset className="pack-selector" aria-describedby="pack-saving">
      <legend>Kies je aantal</legend>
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
              <b>€{item.total}</b>
              <small>{id === 'single' ? '30 ml' : '€' + item.unit + ' per stuk'}</small>
            </label>
          )
        })}
      </div>
      <p id="pack-saving">{hint}</p>
    </fieldset>
  )
}

function RoutineSelector() {
  const { pack, extras, select } = useContext(Pack)
  const { selected, total, extraCost } = jellyOffer(pack, extras)
  const all = jellyOffer(pack, 'both')
  const [open, setOpen] = useState(extras !== 'none')
  useEffect(() => {
    if (extras !== 'none') setOpen(true)
  }, [extras])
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
              : 'Reiniging of dagcrème erbij?'}
          </strong>
          <small>
            {selected.length ? '+ €' + extraCost + ' · Keuze aanpassen' : 'Optioneel · vanaf €26'}
          </small>
        </span>
        <Plus size={19} />
      </button>
      <div id="routine-choice" hidden={!open}>
        <p>
          Gebruik gerust wat je al hebt. Je kunt van elk product één exemplaar toevoegen. Beide bevatten
          parfum.
        </p>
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

function PaymentChoice({ sales }: { sales: boolean }) {
  const { pack, extras, total, half, contents } = useOffer()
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
      <input type="hidden" name="extras" value={extras} />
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
        {contents} · Totaal €{total} inclusief bezorging in Nederland
      </p>
    </form>
  )
}

export function ProductOffer({
  sales,
  shared,
  reminders,
}: {
  sales: boolean
  shared: boolean
  reminders: boolean
}) {
  const { pack, extras, quantity, unit, total, perMl, volume, contents, saving } = useOffer()
  return (
    <>
      <div className="product-heading">
        <h1 id="product-name">Jelly Serum</h1>
        <strong aria-live="polite" aria-atomic="true">
          <span className="sr-only">{contents} voor </span>€{total}
          {extras !== 'none' && <small>hele set</small>}
        </strong>
      </div>
      {extras !== 'none' && (
        <p className="included-extras">
          Met{' '}
          {extras === 'milk'
            ? 'reinigingsmelk'
            : extras === 'cream'
              ? 'dagcrème'
              : 'reinigingsmelk en dagcrème'}
        </p>
      )}
      <p className="product-unit">
        {extras !== 'none' && 'Serum · '}
        {volume} &nbsp; / &nbsp; €{perMl} per ml
      </p>
      <p className="product-summary">
        {extras === 'both'
          ? 'Reinigingsmelk, een dun laagje serum en dagcrème. Drie stappen voor de ochtend, samen in één pakket.'
          : extras === 'milk'
            ? 'Masseer de reinigingsmelk in en spoel af met water. Breng daarna een dun laagje Jelly Serum aan onder je eigen crème.'
            : extras === 'cream'
              ? 'Breng na het reinigen eerst het lichte Jelly Serum aan. Gebruik daarna de dagcrème met bisabolol.'
              : quantity > 1 && shared
                ? 'Samen bestellen? Dan hebben jullie ieder een flacon voor €' +
                  unit +
                  '. Eén van jullie betaalt en ontvangt het hele pakket.'
                : 'Een lichte gel voor onder je crème. Hyaluronzuur, glycerine en Sodium PCA helpen je huid vocht vast te houden.'}
      </p>
      <p className="product-delivery">Inclusief btw en bezorging in Nederland</p>
      <div className="product-purchase">
        <PackSelector />
        <RoutineSelector />
        <div data-buy-panel id="jouw-keuze">
          {extras !== 'none' && (
            <div className="routine-tally" tabIndex={-1}>
              <span>
                {contents}
                <small>{saving ? '€' + saving + ' voordeel · ' : ''}Eén bezorgadres</small>
              </span>
              <b>€{total}</b>
            </div>
          )}
          {sales ? (
            <PaymentChoice sales />
          ) : (
            <>
              <h2>Binnenkort verkrijgbaar</h2>
              <InterestForm
                intro="Je krijgt één e-mail zodra je kunt bestellen."
                pack={pack}
                extras={extras}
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
        <KeepChoice pack={pack} extras={extras} reminders={sales && reminders} />
        {(quantity > 1 || extras !== 'none') && (
          <ShareDuo
            key={pack + extras}
            pack={pack}
            extras={extras}
            label={
              extras !== 'none'
                ? 'Deel deze combinatie'
                : shared
                  ? 'Deel het ' + pack
                  : 'Vraag iemand om samen te bestellen'
            }
          />
        )}
      </div>
    </>
  )
}

export function OfferPaymentText({ sales }: { sales: boolean }) {
  const { half, total } = useOffer()
  return (
    <p id="bezorging">
      {sales ? 'Je kunt' : 'Zodra de verkoop begint kun je'} voor je keuze €{half} bij je bestelling en €
      {half} na levering betalen, of €{total} in één keer.
    </p>
  )
}

export function ProductReturn({ sales }: { sales: boolean }) {
  const { contents, total, extras, pack } = useOffer()
  return (
    <aside className="product-return" data-hide-sticky>
      <div>
        <h2>
          {extras !== 'none' ? 'Jouw routine' : pack === 'single' ? 'Jelly Serum' : 'Jelly Serum ' + pack}
        </h2>
        <p>
          {contents} · €{total} inclusief bezorging in Nederland
        </p>
      </div>
      <a className="action" href="#jouw-keuze">
        {sales ? 'Kies je betaling' : 'Mail me bij de lancering'}
      </a>
    </aside>
  )
}
