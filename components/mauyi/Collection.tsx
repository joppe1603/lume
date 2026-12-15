'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { JELLY_URL, PRODUCTS, companionPath, jellyOffer, selectionPath, type JellyExtras } from '@/lib/jelly'
import { useOffer } from '@/components/jelly/Offer'
import { ShareDuo } from '@/components/jelly/Share'
import { Check } from './icons'
import './collection.css'

export function ShareBand() {
  const [trio, setTrio] = useState(false)
  const offer = jellyOffer(trio ? 'trio' : 'duo')
  return (
    <section className="duo-band" id="samen" data-hide-sticky aria-labelledby="duo-title">
      <figure>
        <Image
          key={offer.pack}
          src={offer.image}
          alt={trio ? 'Drie flacons MAUYI Jelly Serum' : 'Twee flacons MAUYI Jelly Serum op een glazen plank'}
          fill
          sizes="(max-width:760px) 100vw, 48vw"
        />
      </figure>
      <div>
        <div role="group" className="sharing-toggle" aria-label="Met hoeveel wil je delen?">
          <button type="button" aria-pressed={!trio} onClick={() => setTrio(false)}>
            Met z’n tweeën
          </button>
          <button type="button" aria-pressed={trio} onClick={() => setTrio(true)}>
            Met z’n drieën
          </button>
        </div>
        <h2 className="heading" id="duo-title">
          Eentje voor jou.
          <br />
          {trio ? 'Twee voor wie?' : 'Eentje voor wie?'}
        </h2>
        <p className="lead">
          Ieder een eigen flacon van 30 ml. Eén van jullie betaalt en ontvangt het hele pakket.
        </p>
        <div aria-live="polite" aria-atomic="true">
          <p className="duo-price">
            <strong>€{offer.total} samen</strong>
            <span>€{offer.unit} per flacon</span>
          </p>
          <p>
            €{offer.saving} minder dan {trio ? 'drie' : 'twee'} losse flacons. Inclusief bezorging op één
            Nederlands adres.
          </p>
        </div>
        <div className="action-row">
          <Link className="action" href={selectionPath(offer.pack, 'none', 'home-' + offer.pack)}>
            Bekijk het {offer.pack}
          </Link>
          <ShareDuo pack={offer.pack} key={offer.pack} label={'Deel het ' + offer.pack} />
        </div>
      </div>
    </section>
  )
}

const pantry = [
  ['none', 'Allebei', 'Je eigen reiniger en crème kunnen blijven. Zet het serum ertussen.'],
  ['cream', 'Alleen reiniger', 'Het serum komt na je reiniger. Met de dagcrème sluit je de verzorging af.'],
  ['milk', 'Alleen crème', 'Gebruik de melk vóór het serum en eindig met je eigen crème.'],
  [
    'both',
    'Ik zoek beide',
    'Begin met reinigingsmelk, verdeel een dun laagje serum en breng de dagcrème aan.',
  ],
] as const

export function RoutineShelf({ via = 'home-routine' }: { via?: string }) {
  const [extras, setExtras] = useState<JellyExtras>('none')
  const offer = jellyOffer('single', extras)
  const choice = pantry.find(([id]) => id === extras)
  return (
    <section className="collection-shelf" id="jouw-routine" data-hide-sticky aria-labelledby="shelf-question">
      <figure>
        <Image
          src="/jelly/routine-set.webp"
          alt="De drie stappen van links naar rechts, reinigingsmelk, Jelly Serum en dagcrème"
          fill
          sizes="(max-width:800px) 100vw, 50vw"
        />
      </figure>
      <div className="collection-picker">
        <p className="collection-kicker">Je ochtendroutine</p>
        <h2 className="heading" id="shelf-question">
          Wat heb je al in huis?
        </h2>
        <p>Een reiniger, een crème of allebei? Kies wat er nu bij je wastafel staat.</p>
        <div role="group" aria-labelledby="shelf-question" className="collection-buttons">
          {pantry.map(([id, text]) => (
            <button type="button" key={id} aria-pressed={extras === id} onClick={() => setExtras(id)}>
              {extras === id && <Check size={16} />}
              {text}
            </button>
          ))}
        </div>
        <div className="collection-answer" aria-live="polite" aria-atomic="true">
          <p key={extras}>{choice?.[2]}</p>
          <div>
            <span>Jelly Serum{offer.selected.map((id) => ' + ' + PRODUCTS[id].name).join('')}</span>
            <b>€{offer.total}</b>
          </div>
          <small>
            {extras === 'both' ? 'Inclusief €4 setvoordeel. ' : ''}Bezorging in Nederland inbegrepen.
          </small>
        </div>
        <Link className="action" href={selectionPath('single', extras, via)}>
          {extras === 'none' ? 'Bekijk het serum' : 'Bekijk je combinatie'} · €{offer.total}
        </Link>
        <p className="collection-note">
          De drie producten bevatten parfum. <Link href="/routine#etiket">Meer over de formules</Link>
        </p>
      </div>
    </section>
  )
}

export function ProductSteps({ active }: { active?: 'milk' | 'cream' | 'serum' }) {
  const current = useOffer()
  const steps = [
    {
      id: 'milk',
      href: companionPath('milk', current.pack, current.extras),
      name: PRODUCTS.milk.name,
      amount: '190 ml',
      image: PRODUCTS.milk.image,
      price: '€26 erbij',
      step: '01',
      use: 'Masseer zacht in en spoel de melk af met water.',
    },
    {
      id: 'serum',
      href: JELLY_URL,
      name: 'Jelly Serum',
      amount: '30 ml',
      image: '/jelly/flacon-en-doos.webp',
      price: '€52',
      step: '02',
      use: 'Verdeel een dun laagje gel met je vingertoppen.',
    },
    {
      id: 'cream',
      href: companionPath('cream', current.pack, current.extras),
      name: PRODUCTS.cream.name,
      amount: '50 ml',
      image: PRODUCTS.cream.image,
      price: '€36 erbij',
      step: '03',
      use: 'Breng de crème aan en sluit overdag af met zonbescherming.',
    },
  ]
  return (
    <section className="collection-steps" aria-labelledby="steps-title" id="de-producten">
      <div className="collection-steps-head">
        <h2 className="heading" id="steps-title">
          Van reiniging tot crème
        </h2>
        <p>
          Je kiest het serum als basis. De melk en dagcrème kun je erbij nemen. Samen kosten de drie producten
          €110.
        </p>
      </div>
      <div className="collection-grid">
        {steps.map(({ id, href, name, amount, image, price, step, use }) => (
          <Link key={id} href={id === active ? '#ma-inhoud' : href}>
            <figure>
              <Image src={image} alt="" fill sizes="(max-width:680px) 30vw, 27vw" />
              <span>{step}</span>
            </figure>
            <div>
              <h3>{name}</h3>
              <span>
                {amount} · {price}
              </span>
              <p>{use}</p>
              <small>
                {id === active
                  ? 'Terug naar boven'
                  : 'Bekijk ' +
                    (id === 'serum' ? 'het serum' : id === 'milk' ? 'de reinigingsmelk' : 'de dagcrème')}
              </small>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
