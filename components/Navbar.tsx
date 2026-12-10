'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { JELLY_URL } from '@/lib/jelly'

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
  const button = useRef<HTMLButtonElement>(null)
  useEffect(()=>setOpen(false),[pathname])
  function close(){setOpen(false);button.current?.focus()}
  return <header className="mauyi-site-header" onKeyDown={e=>{if(e.key==='Escape')close()}}>
    <div className="mauyi-nav-inner">
      <Link href="/" className="mauyi-wordmark" aria-label="MAUYI, home"><img src="/icon.svg" width="30" height="30" alt=""/>MAUYI</Link>
      <nav className="mauyi-links" aria-label="Hoofdnavigatie">{links.map(l=><Link aria-current={pathname===l.href?'page':undefined} key={l.href} href={l.href}>{l.label}</Link>)}</nav>
      <div className="mauyi-nav-actions"><a className="mauyi-bag" href="/kassa/winkelmand" aria-label="Winkelmand"><svg width="20" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg></a>
      <Link className="mauyi-shop-link" href={JELLY_URL+'#verkrijgbaar'}>Verkrijgbaarheid</Link>
      <button ref={button} className="mauyi-menu" onClick={()=>setOpen(!open)} aria-controls="mauyi-mobile-nav" aria-expanded={open} aria-label={open?'Menu sluiten':'Menu openen'}>{open?'Sluit':'Menu'}</button></div>
    </div>
    <nav id="mauyi-mobile-nav" className="mauyi-mobile" hidden={!open} aria-label="Mobiele navigatie">{[...links,{href:'/faq',label:'Klantenservice'}].map(l=><Link onClick={()=>setOpen(false)} key={l.href} href={l.href}>{l.label}<span>↗</span></Link>)}</nav>
  </header>
}
