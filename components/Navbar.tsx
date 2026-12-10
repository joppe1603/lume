'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import Breadcrumbs from './Breadcrumbs'
import { JELLY_URL } from '@/lib/jelly'
import { Arrow } from './mauyi/icons'

const links = [
  { href: JELLY_URL, label: 'Jelly Serum' },
  { href: '/routine', label: 'De routine' },
  { href: '/ingredients', label: 'Ingrediënten' },
  { href: '/journal', label: 'Journal' },
  { href: '/waarom-mauyi', label: 'Over MAUYI' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open,setOpen] = useState(false)
  const [scrolled,setScrolled] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(()=>setOpen(false),[pathname])
  useEffect(()=>{const on=()=>setScrolled(window.scrollY>12);on();window.addEventListener('scroll',on,{passive:true});return()=>window.removeEventListener('scroll',on)},[])
  function close(){setOpen(false);button.current?.focus()}
  return <><a href="#ma-inhoud" className="ma-skip">Naar de inhoud</a><div className="mx-announce" role="note"><div className="mx-announce-inner"><span><b>Betaal de helft na levering</b> · €26 nu, €26 als het binnen is</span><span>Bezorging in Nederland inbegrepen</span><span>14 dagen bedenktijd</span></div></div><header className={'mauyi-site-header'+(scrolled?' is-scrolled':'')} onKeyDown={e=>{if(e.key==='Escape')close()}}>
    <div className="mauyi-nav-inner">
      <Link href="/" className="mauyi-wordmark" aria-label="MAUYI, home"><img src="/icon.svg" width="30" height="30" alt=""/>MAUYI</Link>
      <nav className="mauyi-links" aria-label="Hoofdnavigatie">{links.map(l=><Link aria-current={pathname===l.href?'page':undefined} key={l.href} href={l.href}>{l.label}</Link>)}</nav>
      <div className="mauyi-nav-actions"><Link className="mx-nav-cta" href={JELLY_URL+'?via=nav#verkrijgbaar'}>Shop het serum<Arrow/></Link>
      <button ref={button} className="mauyi-menu" onClick={()=>setOpen(!open)} aria-controls="mauyi-mobile-nav" aria-expanded={open} aria-label={open?'Menu sluiten':'Menu openen'}>{open?'Sluit':'Menu'}</button></div>
    </div>
    <nav id="mauyi-mobile-nav" className="mauyi-mobile" hidden={!open} aria-label="Mobiele navigatie">{[...links,{href:'/faq',label:'Klantenservice'}].map(l=><Link onClick={()=>setOpen(false)} key={l.href} href={l.href}>{l.label}</Link>)}</nav>
  </header><Breadcrumbs path={pathname}/><span id="ma-inhoud" tabIndex={-1}/></>
}
