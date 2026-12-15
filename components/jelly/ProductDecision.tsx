'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Moon, Sun } from '@/components/mauyi/icons'

const moments = {
  morning: {
    image: '/jelly/aanbrengen.webp',
    alt: 'Een vrouw verdeelt een dun laagje serum over haar wang',
    steps: [
      'Reinig je gezicht en dep je huid licht droog.',
      'Verdeel een dun laagje Jelly Serum over je gezicht met schone vingertoppen.',
      'Breng je dagcrème aan en eindig met zonbescherming.',
    ],
  },
  evening: {
    image: '/jelly/ritueel.webp',
    alt: 'Gezichtsverzorging aanbrengen in het avondlicht',
    steps: [
      'Verwijder make-up en zonnebrand en reinig je gezicht.',
      'Breng de gel aan op je schone huid. Verdeel hem ook langs je kaaklijn.',
      'Laat de gel even intrekken en sluit af met je nachtcrème.',
    ],
  },
}

export function SerumRoutine() {
  const [evening, setEvening] = useState(false)
  const moment = evening ? moments.evening : moments.morning
  return (
    <section className="serum-routine" id="zo-gebruik-je-het" aria-labelledby="routine-title">
      <figure>
        <Image
          key={moment.image}
          src={moment.image}
          alt={moment.alt}
          fill
          sizes="(max-width: 760px) 100vw, 50vw"
        />
      </figure>
      <div className="routine-copy" id="de-routine">
        <h2 id="routine-title" className="heading">
          Zo gebruik je het serum
        </h2>
        <div className="moment-switch" role="group" aria-label="Kies je moment">
          <button type="button" aria-pressed={!evening} onClick={() => setEvening(false)}>
            <Sun size={20} />
            Ochtend
          </button>
          <button type="button" aria-pressed={evening} onClick={() => setEvening(true)}>
            <Moon size={20} />
            Avond
          </button>
        </div>
        <div aria-live="polite">
          <ol key={moment.image}>
            {moment.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <Link className="text-link" href={evening ? '/routine#avond' : '/routine#ochtend'}>
          Bekijk de volledige routine
        </Link>
      </div>
    </section>
  )
}
