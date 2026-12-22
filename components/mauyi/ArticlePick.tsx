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

export default function ArticlePick({kind}: { kind: keyof typeof picks }) {
  const [slug, variant, name, note] = picks[kind]
  const [offer, setOffer] = useState<{id:string; amount:number; size:string}|null>(null)
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/collection', {cache:'no-store',signal:controller.signal})
      .then(r=>r.ok ? r.json() : null)
      .then(data=>{
        const item = data?.preview?.[variant]
        if (item && Number.isFinite(item.price) && item.price>0 && item.price===data?.prices?.[variant] && !controller.signal.aborted)
          setOffer({id:variant, amount:item.price, size:item.size})
      }).catch(()=>{})
    return ()=>controller.abort()
  },[variant])
  return <Link className={css.pick} prefetch={false} href={'/products/'+slug+(kind==='hydration'?'?variant='+variant:'')}>
    <Image src={'/ontwerpen/'+slug+'.webp'} width={72} height={92} alt="" unoptimized />
    <span><strong>{name}</strong><small>{note}</small>
      <b>Bekijk {kind==='gel'?'gel':'serum'}{offer?.id===variant ? ' · '+offer.size+' · €'+offer.amount.toLocaleString('nl-NL') : ''}</b>
    </span>
  </Link>
}
