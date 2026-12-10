'use client'

import { useEffect, useState } from 'react'
import { JELLY_PRICE } from '@/lib/jelly'

export default function AvailabilityBar({sales}:{sales:boolean}) {
  const [visible,setVisible] = useState(false)
  useEffect(()=>{
    const form=document.querySelector('.j-hero')
    const ending=document.querySelector('.ma-return-product')
    if (!form || !ending || !window.IntersectionObserver) return
    let pastForm=false
    let nearEnd=false
    const update=()=>setVisible(pastForm && !nearEnd)
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.target===form) pastForm=entry.boundingClientRect.bottom<=0
        if(entry.target===ending) nearEnd=entry.isIntersecting || entry.boundingClientRect.top<0
      }
      update()
    })
    observer.observe(form);observer.observe(ending)
    return ()=>observer.disconnect()
  },[])
  if (!visible) return null
  return <aside className="serum-mobile-action" aria-label="Prijs en beschikbaarheid">
    <span><strong>Jelly Serum</strong><small>30 ml · €{JELLY_PRICE}</small></span>
    <a href="#verkrijgbaar">{sales ? 'Kies je betaling' : 'Mail me bij de lancering'}</a>
  </aside>
}
