'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Close } from '@/components/mauyi/icons'
import { showCart } from '@/components/mauyi/mand'
import { deliveryTime } from '@/lib/levertijd'
import { wholeEuro, type Deal } from '@/lib/startactie'
import { loadDeal, useCountdown } from './actie'
import Stand from './Stand'
import css from './Startactie.module.css'

const memory = 'ma-startactie-gezien'
const pause = 30 * 86400_000
const quiet = /^\/(privacy|voorwaarden|retourbeleid|herroepen|contact|checkout|admin|unsubscribe|launch|kassa)(\/|$)/
const photos = ['gezicht-lichaam-reiniger', 'peptidencreme', 'krullenverzorging-3-in-1']

function recentlySeen() {
  try {
    const seen = Number(localStorage.getItem(memory))
    return seen > 0 && Date.now() - seen < pause
  } catch { return true }
}
function remember() {
  try { localStorage.setItem(memory, String(Date.now())) } catch { /* It stays closed for this visit. */ }
}

export default function ActiePopup() {
  const path = usePathname()
  const sheet = useRef<HTMLDialogElement>(null)
  const done = useRef(false)
  const [deal, setDeal] = useState<Deal | null>(null)
  const seconds = useCountdown(deal?.ends)
  const blocked = quiet.test(path || '/')

  useEffect(() => {
    if (blocked || done.current || recentlySeen()) return
    let gone = false
    let wait: ReturnType<typeof setTimeout>
    const stop = () => {
      clearTimeout(wait)
      window.removeEventListener('scroll', scrolled)
      document.documentElement.removeEventListener('mouseleave', leaving)
    }
    async function offer() {
      stop()
      const found = await loadDeal()
      if (gone || done.current || !found) return
      // Never interrupt the bag, a menu, the cookie choice or somebody who is typing.
      const active = document.activeElement
      if (document.hidden || document.querySelector('dialog[open],.cookie-options,[aria-modal="true"]')
        || active?.matches('input:not([type=radio],[type=checkbox]),textarea,select')) {
        wait = setTimeout(offer, 10_000)
        return
      }
      done.current = true
      remember()
      setDeal(found)
    }
    function scrolled() {
      const room = document.documentElement.scrollHeight - window.innerHeight
      if (room > 600 && window.scrollY / room > 0.6) void offer()
    }
    // Desktop: the pointer leaves through the top, usually to close the page.
    const from = Date.now()
    function leaving(e: MouseEvent) {
      if (e.clientY <= 0 && Date.now() - from > 5000) void offer()
    }
    wait = setTimeout(offer, 20_000)
    document.documentElement.addEventListener('mouseleave', leaving)
    window.addEventListener('scroll', scrolled, { passive: true })
    return () => {
      gone = true
      stop()
    }
  }, [blocked, path])

  useEffect(() => {
    if (deal && sheet.current && !sheet.current.open) sheet.current.showModal()
  }, [deal])
  useEffect(() => { sheet.current?.close() }, [path])

  if (!deal || seconds <= 0) return null
  const saving = wholeEuro(deal.regular - deal.cents)
  const close = () => sheet.current?.close()
  function take() {
    close()
    if (!showCart({ item: { set: deal!.set, cents: deal!.cents, deal: true }, summary: 'De Basis' }))
      window.location.assign('/#basis')
  }
  return (
    <dialog ref={sheet} className={css.popup} aria-labelledby="startactie-titel"
      onClose={() => setDeal(null)} onClick={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className={css.card}>
        <button type="button" className={css.close} aria-label="Sluiten" onClick={close}><Close /></button>
        <div className={css.photos} aria-hidden="true">
          {photos.map((slug) => <Image key={slug} src={`/productfotos/${slug}/0.jpg`} alt="" width={240} height={318} sizes="150px" />)}
        </div>
        <div className={css.text}>
          <h2 id="startactie-titel">{saving} korting op De Basis</h2>
          <p>Drie producten voor je gezicht, lichaam en krullen.</p>
          <p className={css.price}><s>{wholeEuro(deal.regular)}</s> <strong>{wholeEuro(deal.cents)}</strong> <span>met gratis bezorging</span></p>
          <Stand deal={deal} seconds={seconds} />
          <button type="button" className={css.take} onClick={take}>Pak de korting</button>
          <button type="button" className={css.no} onClick={close}>Nee, bedankt</button>
          <p className={css.small}>Levertijd: {deliveryTime}.</p>
        </div>
      </div>
    </dialog>
  )
}
