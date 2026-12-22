'use client'
import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import css from './ArticlePick.module.css'

export default function RoutineSwitch({ morningCard, eveningCard }: { morningCard: ReactNode; eveningCard: ReactNode }) {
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
      {evening ? eveningCard : morningCard}
    </div>
    <div className="action-row reading-quick">
      <a className="action" href={evening ? '#avondstappen' : '#ochtendstappen'}>
        {evening ? 'Bekijk de 3 avondstappen' : 'Bekijk de 4 ochtendstappen'}
      </a>
      <Link className="text-link" prefetch={false} href={evening ? '/routine/avond' : '/routine/ochtend'}>
        {evening ? 'Kies je avondroutine' : 'Kies je ochtendroutine'}
      </Link>
    </div>
  </section>
}
