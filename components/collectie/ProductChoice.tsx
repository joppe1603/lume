'use client'

import { deliveryTime } from '@/lib/levertijd'
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { showCart } from '../mauyi/mand'
import { Bag } from '../mauyi/icons'
import initial from '@/lib/collectie/keuzeprijzen.json'
import photos from '@/lib/collectie/keuzebeeld.json'
import { studioViews } from '@/lib/collectie/atelier'
import { SaveFavourite, SaveSelection } from './Favourites'
import css from './ProductChoice.module.css'

type Choices = Record<string, { name: string; size: string; price: number; extra: string | null }>
const visuals: Record<string, (string | boolean)[]> = photos
function link(id: string) {
  const [slug, , multiple] = visuals[id]
  return '/products/' + slug + (multiple ? '?variant=' + encodeURIComponent(id) : '')
}
export function useOfferList() {
  const [choices, setChoices] = useState<Choices>(initial)
  const [settled, setSettled] = useState(false)
  const [prices, setPrices] = useState<Record<string, number>>({})
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let disposed = false
    let current: AbortController | undefined
    let retryTimer: ReturnType<typeof setTimeout> | undefined
    async function read(retry: boolean) {
      const controller = new AbortController()
      current = controller
      const timer = setTimeout(() => controller.abort(), 8000)
      try {
        const response = await fetch('/api/collection', { signal: controller.signal, cache: 'no-store' })
        if (!response.ok) {
          if (response.status < 500) retry = false
          throw new Error('Catalogus niet bereikbaar')
        }
        const data = await response.json()
        if (disposed) return
        if (!data?.preview || !Object.keys(data.preview).length || !data.prices) throw new Error('Catalogus ontbreekt')
        setChoices(data.preview)
        setPrices(data.prices)
        setSettled(true)
      } catch {
        if (disposed) return
        if (retry) retryTimer = setTimeout(() => read(false), 600)
        else setFailed(true)
      } finally {
        clearTimeout(timer)
      }
    }
    void read(true)
    return () => {
      disposed = true
      clearTimeout(retryTimer)
      current?.abort()
    }
  }, [attempt])
  function retry() {
    setFailed(false)
    setSettled(false)
    setPrices({})
    setAttempt(n => n + 1)
  }
  return { choices, prices, settled, failed, retry }
}
export default function ProductChoice({ variant }: { variant: string }) {
  const offers = useOfferList()
  return <Choice variant={variant} offers={offers} />
}
export function Choice({ variant, offers }: {variant:string; offers: ReturnType<typeof useOfferList>}) {
  const { choices, prices, settled } = offers
  const formId = useId()
  const mainBuy = useRef<HTMLButtonElement>(null)
  const [sticky, setSticky] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const locked = useRef(false)
  const [added, setAdded] = useState('')
  useEffect(() => {
    const reset = () => { locked.current = false; setLeaving(false) }
    reset()
    setAdded('')
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [variant])
  useEffect(() => {
    const button = mainBuy.current
    if (!button) return
    const footer = document.querySelector('footer')
    let frame = 0
    const check = () => {
      frame = 0
      const bounds = button.getBoundingClientRect()
      const bottom = window.innerHeight
      const above = bounds.bottom <= 58
      const below = bounds.top >= bottom && window.innerWidth < 800
      const atFooter = footer && footer.getBoundingClientRect().top < bottom
      setSticky((above || below) && !atFooter && bounds.width > 0)
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(check) }
    const observer = new ResizeObserver(queue)
    observer.observe(document.body)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    check()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [variant, prices])
  const p = choices[variant]
  if (!p || !visuals[variant]) return null
  const pack = /^(\d+) × (\d+) ml$/.exec(p.size)
  const count = pack ? Number(pack[1]) : 0
  const live = settled && Number.isFinite(p.price) && p.price > 0 && prices[variant] === p.price
  const id = p.extra || ''
  const extra = choices[id]
  const show = extra && visuals[id] && (!live || prices[id] === extra.price)
  const selected = !!show && added === id
  const total = p.price + (selected ? extra.price : 0)
  const item = { ma_variant: variant, ...(selected && { ma_add: id }) }
  const add = () => {
    if (live && !locked.current && !showCart({ item, summary: p.name + (selected ? ' + ' + extra.name : '') })) mainBuy.current?.form?.requestSubmit()
  }
  const originals: Record<string,string> = {
    'bioactive-prebiotics-jelly-serum': '/jelly/flacon-en-doos.webp',
    'gentle-cleansing-milk': '/jelly/reinigingsmelk.webp',
    'moisturising-day-cream-2': '/jelly/dagcreme-pomp.webp',
  }
  const photo = show ? originals[id] || '/ontwerpen/' + visuals[id][1] + '.webp' : ''
  return (
    <form className={css.choice} action="/kassa/start" method="post" id={formId} onSubmit={event => {
      if (!live || locked.current) return event.preventDefault()
      locked.current = true
      setLeaving(true)
      if (showCart({ item, direct: event.currentTarget, onReturn: () => {
        locked.current = false
        setLeaving(false)
      } })) event.preventDefault()
    }}>
      {pack && count > 1 && (
        <p>{count} zakjes · {count * Number(pack[2])} ml in totaal · €{(p.price / count).toLocaleString('nl-NL', { maximumFractionDigits: 2 })} per zakje. Bezorging inbegrepen.</p>
      )}
      <input type="hidden" name="ma_variant" value={variant} />
      {show && <div className={css.pair} data-added={selected}>
        <a href={link(id)}>
          <Image src={studioViews(photo, extra.name)[0]?.src || photo} alt="" width={68} height={84} sizes="(max-width: 540px) 50px, 64px" />
          <span><small>Past erbij</small><strong>{extra.name}</strong><span>{extra.size} · €{extra.price}</span></span>
        </a>
        <button type="button" disabled={leaving} aria-pressed={selected} aria-label={(selected ? 'Verwijder ' : 'Voeg toe · ') + extra.name} onClick={() => setAdded(selected ? '' : id)}>
          {selected ? 'Verwijder' : 'Voeg toe'}
        </button>
        {selected && <input type="hidden" name="ma_add" value={id}/>}
      </div>}
      {live ? <>
        <button ref={mainBuy} type="button" disabled={leaving} onClick={add}>
          <Bag size={20} /> In winkelmand <b aria-live="polite">€{total}</b>
        </button>
        <div className={css.after}>
          <button type="submit" disabled={leaving} aria-live="polite" aria-busy={leaving}>{leaving ? 'Kassa openen…' : 'Direct afrekenen'}</button>
          <span className={css.delivery}>Gratis bezorging in NL</span>
        </div>
        <p className={css.term}>Levertijd: <strong>{deliveryTime}</strong> <a href="/retourbeleid#bezorging">Over de bezorging</a></p>
        <SaveFavourite compact path={link(variant)} name={p.name} />
        {sticky && createPortal(
          <aside className={css.dock} aria-label="Je productkeuze">
            <div>
              <span><strong>{p.name}</strong><small>{selected ? 'Inclusief ' + extra.name : p.size} · €{total}</small></span>
              <button type="button" form={formId} disabled={leaving} onClick={add}><Bag size={18} /> {leaving ? 'Kassa openen…' : 'In winkelmand'}</button>
            </div>
          </aside>, document.body)}
      </> : offers.failed ? <>
        <span className={css.wait} role="status">De prijs en voorraad konden niet worden geladen.</span>
        <button type="button" onClick={offers.retry}>Opnieuw controleren</button>
      </> : !settled ? <span className={css.wait} role="status">Beschikbaarheid controleren…</span> :
        <SaveSelection paths={selected ? [link(variant), link(id)] : [link(variant)]} total={total}/>}
    </form>
  )
}
