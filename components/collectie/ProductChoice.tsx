'use client'

import { useEffect, useState } from 'react'
import initial from '@/lib/collectie/keuzeprijzen.json'
import photos from '@/lib/collectie/keuzebeeld.json'
import { studioViews } from '@/lib/collectie/atelier'
import { SaveSelection } from './Favourites'
import css from './ProductChoice.module.css'

type Choices = Record<string, { name: string; size: string; price: number; extra: string | null }>
const visuals: Record<string, (string | boolean)[]> = photos
function link(id: string) {
  if (id === 'moisturising-day-cream-3') return '/products/dagcreme#uitvoeringen'
  const [slug, , multiple] = visuals[id]
  return '/products/' + slug + (multiple ? '?variant=' + encodeURIComponent(id) : '')
}
export function useOfferList() {
  const [choices, setChoices] = useState<Choices>(initial)
  const [prices, setPrices] = useState<Record<string, number>>({})
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/collection', { signal: controller.signal, cache: 'no-store' })
      .then(async (r): Promise<{preview?: Choices; prices?: Record<string, number>}> => r.ok ? await r.json() : {})
      .then(({ preview, prices }) => {
        if (preview && Object.keys(preview).length) setChoices(preview)
        if (prices) setPrices(prices)
      }).catch(() => {})
    return () => controller.abort()
  }, [])
  return {choices, prices}
}
export default function ProductChoice({ variant }: { variant: string }) {
  const offers = useOfferList()
  return <Choice variant={variant} offers={offers} />
}
export function Choice({ variant, offers }: {variant:string; offers: ReturnType<typeof useOfferList>}) {
  const { choices, prices } = offers
  const [added, setAdded] = useState('')
  const p = choices[variant]
  if (!p || !visuals[variant]) return null
  const live = prices[variant] === p.price
  const id = p.extra || ''
  const extra = choices[id]
  const show = extra && visuals[id] && (!live || prices[id] === extra.price)
  const selected = !!show && added === id
  const total = p.price + (selected ? extra.price : 0)
  const originals: Record<string,string> = {
    'bioactive-prebiotics-jelly-serum': '/jelly/flacon-en-doos.webp',
    'gentle-cleansing-milk': '/jelly/reinigingsmelk.webp',
    'moisturising-day-cream-2': '/jelly/dagcreme-pomp.webp',
  }
  const photo = show ? originals[id] || '/ontwerpen/' + visuals[id][1] + '.webp' : ''
  return (
    <form className={css.choice} action="/kassa/start" method="post">
      {p.size.startsWith('5 ×') && <p>Set van 5 zakjes · €5 per zakje. Bezorging inbegrepen.</p>}
      <input type="hidden" name="ma_variant" value={variant} />
      {show && <div className={css.pair} data-added={selected}>
        <a href={link(id)}>
          <img src={studioViews(photo, extra.name)[0]?.src || photo} alt="" width="68" height="84"/>
          <span><small>Past erbij</small><strong>{extra.name}</strong><span>{extra.size} · €{extra.price}</span></span>
        </a>
        <button type="button" aria-pressed={selected} aria-label={extra.name + (selected ? ' verwijderen' : ' toevoegen')} onClick={() => setAdded(selected ? '' : id)}>
          {selected ? 'Verwijder' : 'Voeg toe'}
        </button>
        {selected && <input type="hidden" name="ma_add" value={id}/>}
      </div>}
      {live ? <><button type="submit">Naar de kassa <b aria-live="polite">€{total}</b></button><span className={css.delivery}>Gratis bezorging in Nederland</span></> :
        <SaveSelection paths={selected ? [link(variant), link(id)] : [link(variant)]} total={total}/>}
    </form>
  )
}
