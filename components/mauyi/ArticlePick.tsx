'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import css from './ArticlePick.module.css'

const picks = {
  evening: ['retinol-alternatief-serum','retinol-alternative-serum','Serum met retinolalternatief','Met Bidens pilosa, zonder retinol'],
  hydration: ['hydraterend-serum','hydrating-serum-2','Hydraterend serum','Met glycerine en hyaluronzuur'],
  gel: ['hyaluron-gel','double-hydration-boost-gel','Hyalurongel','Lichte gel met aloë vera en witte thee'],
} as const

export function RoutinePick() {
  const [evening, setEvening] = useState(false)
  useEffect(() => {
    const syncMoment = () => {
      if (['#avondstappen', '#sectie-5'].includes(location.hash)) setEvening(true)
      if (['#ochtendstappen', '#sectie-0'].includes(location.hash)) setEvening(false)
    }
    syncMoment()
    window.addEventListener('hashchange', syncMoment)
    return () => window.removeEventListener('hashchange', syncMoment)
  }, [])
  return <section className={css.routine} aria-label="Volgorde van je skincare">
    <div role="group" aria-label="Kies een moment">
      <button type="button" aria-pressed={!evening} onClick={() => setEvening(false)}>Ochtend</button>
      <button type="button" aria-pressed={evening} onClick={() => setEvening(true)}>Avond</button>
    </div>
    <div aria-live="polite">
      <ol>
        <li>{evening ? 'Verwijder make-up en SPF. Reinig je gezicht.' : 'Reinig je gezicht.'}</li>
        <li>{evening ? 'Gebruik eventueel een serum op waterbasis.' : 'Breng eventueel een dunne laag gel of serum aan.'}</li>
        <li>{evening ? 'Sluit af met je gezichtscrème.' : 'Breng je dagcrème aan.'}</li>
        {!evening && <li>Eindig met zonnebrand. Daarna kan je make-up op.</li>}
      </ol>
      <ArticlePick kind={evening ? 'evening' : 'gel'} />
    </div>
    <div className="action-row reading-quick">
      <a className="action" href={evening ? '#avondstappen' : '#ochtendstappen'}>
        {evening ? 'Bekijk de 3 avondstappen' : 'Bekijk de 4 ochtendstappen'}
      </a>
      <Link className="text-link" href={evening ? '/routine/avond' : '/routine/ochtend'}>
        {evening ? 'Kies je avondroutine' : 'Kies je ochtendroutine'}
      </Link>
    </div>
  </section>
}

export default function ArticlePick({kind}: { kind: keyof typeof picks }) {
  const [slug, variant, name, note] = picks[kind]
  const [offers, setOffers] = useState<Record<string, {amount:number; size:string}>>({})
  const offer = offers[variant]
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/collection', {cache:'no-store',signal:controller.signal})
      .then(r=>r.ok ? r.json() : null)
      .then(data=>{
        if (controller.signal.aborted) return
        const current: Record<string, {amount:number; size:string}> = {}
        for (const [, id] of Object.values(picks)) {
          const item = data?.preview?.[id]
          if (item && Number.isFinite(item.price) && item.price > 0 && item.price === data?.prices?.[id])
            current[id] = {amount:item.price, size:item.size}
        }
        setOffers(current)
      }).catch(()=>{})
    return ()=>controller.abort()
  },[])
  return <Link className={css.pick} prefetch={false} href={'/products/'+slug+(kind==='hydration'?'?variant='+variant:'')}>
    <Image src={'/ontwerpen/'+slug+'.webp'} width={72} height={92} alt="" unoptimized />
    <span><strong>{name}</strong><small>{note}</small>
      <b>Bekijk {kind==='gel'?'gel':'serum'}{offer ? ' · '+offer.size+' · €'+offer.amount.toLocaleString('nl-NL') : ''}</b>
    </span>
  </Link>
}
