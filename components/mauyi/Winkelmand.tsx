'use client'

import { deliveryNote, deliveryTime } from '@/lib/levertijd'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Bag, Close } from './icons'
import { countStep } from '@/lib/jelly-flow'
import { cartEvent, showCart, type CartAction, type RequestItem } from './mand'
import { loadDeal } from '@/components/startactie/actie'
import { basisNames, names } from '@/components/startactie/basis'
import type { Deal } from '@/lib/startactie'
import css from './Winkelmand.module.css'

type Item = { id: string; name: string; image: string; size: string; cents: number }
type Cart = {
  items: (Item & { units: number; slug: string })[]
  cents: number
  saved?: number
  offer: (Item & { regular: number }) | null
  revision: string
  nonce: string
  message?: string
}

const checkout = '/kassa/afrekenen'
const fallback = '/kassa/winkelmand'
const hint = 'ma-winkelmand'
const euro = (cents: number) => '€' + (cents / 100).toLocaleString('nl-NL', { minimumFractionDigits: cents % 100 ? 2 : 0 })
class Reread extends Error {}
const countItems = (cart?: Cart) => cart?.items.reduce((sum, item) => sum + item.units, 0) || 0
const address = (item: Cart['items'][number]) => '/products/' + item.slug + '?variant=' + encodeURIComponent(item.id)

function request(fields: Record<string, string>, cart?: Cart): Promise<Cart>
function request(fields: { ma_bag: 'read' }, cart: undefined, direct: true): Promise<Cart | null>
async function request(fields: Record<string, string>, cart?: Cart, direct = false): Promise<Cart | null> {
  const response = await fetch('/kassa/start', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'X-Requested-With': 'XMLHttpRequest', ...(direct ? { 'X-Mauyi-Direct': '1' } : {}) },
    body: new URLSearchParams({ ...fields, ...(cart && { nonce: cart.nonce, revision: cart.revision }) }),
    redirect: 'error',
    cache: 'no-store',
    signal: AbortSignal.timeout(24000),
  })
  if (direct && response.status === 204 && response.headers.get('X-Mauyi-Cart') === 'no-session') return null
  const data = await response.json()
  if (!response.ok && data.reread === true) throw new Reread(data.message)
  if (!response.ok || !Array.isArray(data.items) || !data.nonce || !data.revision || !Number.isInteger(data.cents))
    throw new Error(typeof data.message === 'string' ? data.message : '')
  return data
}

function fields(item: RequestItem): Record<string, string> {
  if ('set' in item) return { ma_bag: 'set', ma_set: item.set.join(','), ma_cents: String(item.cents), ...(item.deal && { ma_deal: '1' }) }
  return { ma_bag: 'pack' in item ? 'routine' : 'add', ...item }
}

export default function Winkelmand() {
  const sheet = useRef<HTMLDialogElement>(null)
  const [cart, setCart] = useState<Cart>()
  const [busy, setBusy] = useState(false)
  const [issue, setIssue] = useState('')
  const [message, setMessage] = useState('')
  const running = useRef(false)
  const latest = useRef<Cart>()
  const [ready, setReady] = useState(false)
  const [deal, setDeal] = useState<Deal | null>(null)
  const count = countItems(cart)
  // One or two of the three are in the bag: show what the rest costs in the promotion.
  const inBag = deal && cart && !cart.saved ? cart.items.filter((item) => deal.set.includes(item.id)) : []
  const missing = deal && inBag.length ? deal.set.filter((id) => !inBag.some((item) => item.id === id)) : []
  const complete = deal && missing.length > 0 && missing.every((id) => basisNames[id])
    ? { set: deal.set, total: deal.cents, extra: deal.cents - inBag.reduce((sum, item) => sum + item.cents, 0), saving: deal.regular - deal.cents }
    : null

  useEffect(() => {
    if (!count) return
    let gone = false
    void loadDeal().then((found) => { if (!gone) setDeal(found) })
    return () => { gone = true }
  }, [count])

  const save = useCallback((data: Cart) => {
    setCart(data)
    latest.current = data
    try {
      if (data.items.length) sessionStorage.setItem(hint, '1')
      else sessionStorage.removeItem(hint)
      // Somebody who already has the promotion does not need the pop-up.
      if (data.saved) localStorage.setItem('ma-startactie-gezien', String(Date.now()))
    } catch { /* Woo keeps the cart even if browser storage is disabled. */ }
  }, [])

  const open = useCallback(async (action: CartAction, remove?: string) => {
    if (running.current || !sheet.current) return action.onReturn?.()
    let navigating = false
    running.current = true
    setBusy(true)
    setIssue('')
    setMessage(action.summary ? action.summary + ' toevoegen…' : 'Winkelmand bijwerken…')
    const display = () => {
      if (sheet.current && !sheet.current.open) sheet.current.showModal()
    }
    if (!action.direct) display()
    try {
      if (action.item && !action.direct) {
        // Add straight away: a first visit has no bag, later visits know its revision.
        // The shop refuses without changing anything if that is out of date.
        const before = latest.current
        try {
          const next = await request(fields(action.item), before)
          if (countItems(next) > countItems(before)) countStep('cart')
          save(next)
          setMessage(next.message || 'Toegevoegd aan je winkelmand.')
          return
        } catch (e) {
          if (!(e instanceof Reread)) throw e
        }
      }
      const current = action.direct && action.item && 'ma_variant' in action.item
        ? await request({ ma_bag: 'read' }, undefined, true)
        : await request({ ma_bag: 'read' })
      if (action.direct && !current?.items.length) {
        // With an empty cart the original checkout supports inline edits to the offer.
        try { sessionStorage.setItem(hint, '1') } catch {}
        if (!action.direct.isConnected) return
        action.direct.submit()
        navigating = true
        countStep('checkout')
        return
      }
      if (!current) throw new Error()
      let next = current
      if (action.item) next = await request(fields(action.item), current)
      else if (remove) next = await request({ ma_bag: 'remove', ma_variant: remove }, current)
      if (action.item && countItems(next) > countItems(current)) countStep('cart')
      save(next)
      if (action.direct) display()
      setMessage(next.message || (remove ? 'Artikel verwijderd.' : action.item ? 'Toegevoegd aan je winkelmand.' : ''))
    } catch (e) {
      if (action.direct) display()
      setMessage('')
      setIssue(e instanceof Error && /^([A-Z][a-z]+ )/.test(e.message) && !/fetch|load|JSON|network|timeout|operation/i.test(e.message)
        ? e.message : 'De winkelmand kon niet worden bijgewerkt. Controleer je keuze.')
    } finally {
      if (!navigating) action.onReturn?.()
      running.current = false
      setBusy(false)
    }
  }, [save])

  useEffect(() => {
    setReady(true)
    const receive = (e: Event) => {
      if (!sheet.current) return
      e.preventDefault()
      void open((e as CustomEvent<CartAction>).detail)
    }
    let restoring = false
    const restore = () => {
      if (running.current || restoring) return
      let active = false
      try { active = sessionStorage.getItem(hint) === '1' } catch {}
      if (!active) return
      restoring = true
      request({ ma_bag: 'read' })
        .then(data => { if (!running.current) save(data) })
        .catch(() => {})
        .finally(() => { restoring = false })
    }
    window.addEventListener(cartEvent, receive)
    window.addEventListener('pageshow', restore)
    restore()
    return () => {
      window.removeEventListener(cartEvent, receive)
      window.removeEventListener('pageshow', restore)
    }
  }, [open, save])

  return <>
    <a className={'icon-control ' + css.icon} aria-label={count ? 'Winkelmand, ' + count + ' artikelen' : 'Winkelmand'}
      href={fallback} aria-haspopup="dialog" onClick={e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        if (showCart()) e.preventDefault()
      }}>
      <Bag />
      {count > 0 && <span aria-hidden="true">{count}</span>}
    </a>
    {ready && createPortal(
      <dialog ref={sheet} className={css.sheet} aria-labelledby="ma-bag-title"
        onClick={e => { if (e.target === e.currentTarget) sheet.current?.close() }}>
        <div className={css.inner}>
          <div className={css.head}>
            <h2 id="ma-bag-title">Winkelmand{count > 0 && <sup>({count})</sup>}</h2>
            <button type="button" aria-label="Winkelmand sluiten" onClick={() => sheet.current?.close()}><Close /></button>
          </div>
          <div className={css.body}>
            <div className={css.note} role="status">{busy ? message : message || (!issue && count ? 'Gratis bezorging in Nederland' : '')}</div>
            {issue && <div role="alert" className={css.problem}>
              <p>{issue}</p>
              <button type="button" onClick={() => void open({})}>Opnieuw laden</button>
              <a href={fallback}>Open in WooCommerce</a>
            </div>}
            {!count && !busy && !issue && <div className={css.empty}>
              <Bag size={40} /><p>Je winkelmand is nog leeg.</p><a href="/shop">Bekijk de collectie</a>
            </div>}
            {cart?.items.map(item => (
              <div key={item.id} className={css.row}>
                <a className={css.photo} href={address(item)} tabIndex={-1} aria-hidden="true">
                  <Image src={item.image} alt="" width={86} height={108} sizes="86px" />
                </a>
                <div>
                  <a className={css.name} href={address(item)}>{item.name}</a>
                  <small>{item.units > 1 ? item.units + ' × ' : ''}{item.size}</small>
                  <button disabled={busy} type="button" aria-label={item.name + ' verwijderen'}
                    onClick={() => void open({}, item.id)}>Verwijder</button>
                </div>
                <strong>{euro(item.cents)}</strong>
              </div>
            ))}
            {complete && !issue && <section className={css.extra + ' ' + css.complete}>
              <h3>Maak De Basis compleet</h3>
              <p>Voeg {names(missing)} toe voor {euro(complete.extra)}. Je bespaart {euro(complete.saving)} op de drie samen.</p>
              <button type="button" disabled={busy} onClick={() => void open({ item: { set: complete.set, cents: complete.total, deal: true } })}>Toevoegen en {euro(complete.saving)} besparen</button>
            </section>}
            {cart?.offer && !complete && !issue && <section className={css.extra}>
              <h3>Past bij je keuze</h3>
              <div>
                <Image src={cart.offer.image} alt="" width={60} height={76} sizes="60px" />
                <span><strong>{cart.offer.name}</strong><small>{cart.offer.size} · + {euro(cart.offer.cents)}</small></span>
                <button type="button" disabled={busy} onClick={() => void open({ item: { ma_variant: cart.offer!.id } })}>Voeg toe</button>
              </div>
              {cart.offer.cents < cart.offer.regular && <p>Met dit product betaal je {euro(cart.offer.regular - cart.offer.cents)} minder voor de complete routine.</p>}
            </section>}
          </div>
          {cart && count > 0 && <div className={css.bottom}>
            <div><span>Bezorging in Nederland</span><strong>Gratis</strong></div>
            {!!cart.saved && <div className={css.deal}><span>Startactie De Basis</span><strong>{euro(cart.saved)} korting verwerkt</strong></div>}
            <div className={css.term}><span>Levertijd</span><strong>{deliveryTime}</strong><small>{deliveryNote}</small></div>
            <div><span>Totaal <small>incl. btw</small></span><strong>{euro(cart.cents)}</strong></div>
            <a
              href={!busy && !issue ? checkout : undefined}
              onClick={() => { if (!busy && !issue) countStep('checkout') }}
              aria-disabled={!!issue || busy}
              className={css.pay}
            >
              Naar de kassa
            </a>
            <button type="button" onClick={() => sheet.current?.close()}>Verder winkelen</button>
          </div>}
        </div>
      </dialog>, document.body)}
  </>
}
