'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { showCart } from '../mauyi/mand'
import { Bag } from '../mauyi/icons'
import initial from '@/lib/collectie/keuzeprijzen.json'
import photos from '@/lib/collectie/keuzebeeld.json'
import { studioViews } from '@/lib/collectie/atelier'
import { SaveSelection } from './Favourites'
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
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/collection', { signal: controller.signal, cache: 'no-store' })
      .then(async (r): Promise<{preview?: Choices; prices?: Record<string, number>}> => r.ok ? await r.json() : {})
      .then(({ preview, prices }) => {
        if (preview && Object.keys(preview).length) setChoices(preview)
        if (prices) setPrices(prices)
      }).catch(() => {}).finally(() => { if (!controller.signal.aborted) setSettled(true) })
    return () => controller.abort()
  }, [])
  return {choices, prices, settled}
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
  const live = prices[variant] === p.price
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
      {p.size.startsWith('5 ×') && <p>Set van 5 zakjes · €5 per zakje. Bezorging inbegrepen.</p>}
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
        {sticky && createPortal(
          <aside className={css.dock} aria-label="Je productkeuze">
            <div>
              <span><strong>{p.name}</strong><small>{selected ? 'Inclusief ' + extra.name : p.size} · €{total}</small></span>
              <button type="button" form={formId} disabled={leaving} onClick={add}><Bag size={18} /> {leaving ? 'Kassa openen…' : 'In winkelmand'}</button>
            </div>
          </aside>, document.body)}
      </> : !settled ? <span className={css.wait} role="status">Beschikbaarheid controleren…</span> :
        <SaveSelection paths={selected ? [link(variant), link(id)] : [link(variant)]} total={total}/>}
    </form>
  )
}
