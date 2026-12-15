'use client'

import { useRef, useState } from 'react'
import { countStep } from '@/lib/jelly-flow'
import { Close } from './icons'

type Preferences = Record<string, string>

export function routineFor({ scent, texture, now, feel }: Preferences) {
  const fragranceFree = scent !== 'ok'
  const rich = texture === 'rich'
  const stay = now === 'serum' && feel === 'fine'
  const basic = now === 'basic'
  const cream = fragranceFree ? 'Parfumvrije crème' : rich ? 'Volle crème' : 'Je eigen crème'
  const serum = fragranceFree || rich || basic ? '' : stay ? 'Je vertrouwde serum' : 'Een dun laagje gelserum'
  const morning = ['Mild reinigen', serum, cream, 'Zonbescherming'].filter(Boolean)
  const evening = [
    'Make-up en SPF verwijderen',
    'Gezicht reinigen',
    now === 'actives' ? 'Volg je eigen productetiket' : '',
    cream,
  ].filter(Boolean)
  const tip = fragranceFree
    ? 'Kijk bij het kiezen van een ' +
      (rich ? 'volle crème' : 'lichte gel') +
      ' op het etiket of er parfum of geurstoffen in zitten.'
    : rich
      ? 'Je houdt van een volle textuur. Probeer je crème eens als enige verzorgende laag na het reinigen.'
      : stay
        ? 'Je huidige serum bevalt je. Houd het bij dat ene serum en breng daarna je crème aan.'
        : basic
          ? 'Begin met een crème die je graag gebruikt. Wil je later een serum toevoegen? Dat komt vóór je crème.'
          : now === 'actives'
            ? 'Probeer nieuwe producten één voor één. Volg voor retinol of vitamine C de aanwijzingen op je eigen verpakking.'
            : feel === 'mixed'
              ? 'Begin op je wangen. Voor je neus en voorhoofd kun je minder gebruiken of de gel overslaan.'
              : now === 'serum'
                ? 'Wil je wisselen? Gebruik de lichte gel op de plek van je huidige serum. Eén serum is genoeg.'
                : feel === 'oily'
                  ? 'Verdeel een klein beetje gel met je vingertoppen. Laat het laagje even zitten vóór je je crème aanbrengt.'
                  : 'Breng de gel aan na je reiniger. Verdeel hem in een dunne laag en gebruik daarna je crème.'
  return { morning, evening, tip }
}

async function makeRoutine(data: ReturnType<typeof routineFor>) {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1440
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas')
  await document.fonts.ready
  const style = getComputedStyle(document.documentElement)
  const serif = style.getPropertyValue('--font-display').trim() || 'Georgia,serif'
  const sans = style.getPropertyValue('--font-sans').trim() || 'Arial,sans-serif'
  const ink = '#122831'
  const wash = '#ecf5f8'
  const muted = '#3b5f6c'
  const line = '#aac2cb'

  function type(text: string, x: number, y: number, size: number, family = sans, color = ink, weight = 400) {
    ctx!.fillStyle = color
    ctx!.font = weight + ' ' + size + 'px ' + family
    ctx!.fillText(text, x, y)
  }
  function rule(y: number) {
    ctx!.fillStyle = line
    ctx!.fillRect(74, y, 932, 2)
  }
  function rows(lines: string[], y: number) {
    lines.forEach((value, i) => {
      type('0' + (i + 1), 406, y + i * 65, 27, sans, muted, 500)
      type(value, 472, y + i * 65, 34)
    })
  }
  ctx.fillStyle = wash
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, 1080, 310)
  ctx.fillStyle = '#d1b27b'
  ctx.beginPath()
  ctx.arc(99, 87, 24, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = ink
  ctx.beginPath()
  ctx.arc(106, 85, 22, 0, Math.PI * 2)
  ctx.fill()
  type('M A U Y I', 145, 102, 43, 'Georgia,serif', '#ffffff')
  type('Mijn routine', 72, 245, 128, serif, '#ffffff')
  type('Ochtend', 74, 442, 75, serif)
  rows(data.morning, 434)
  rule(701)
  type('Avond', 74, 804, 75, serif)
  rows(data.evening, 796)
  rule(1062)
  type('Voor jou', 74, 1152, 54, serif)
  ctx.font = '400 34px ' + sans
  let row = ''
  let y = 1219
  for (const word of data.tip.split(' ')) {
    const next = row ? row + ' ' + word : word
    if (ctx.measureText(next).width > 928) {
      type(row, 74, y, 34)
      y += 46
      row = word
    } else row = next
  }
  type(row, 74, y, 34)
  type('mauyi.nl/serumtest', 74, 1382, 29, sans, muted, 500)
  return canvas.toDataURL('image/png')
}

export default function RoutineCard({ answers }: { answers: Preferences }) {
  const panel = useRef<HTMLDialogElement>(null)
  const [picture, setPicture] = useState('')
  const [failed, setFailed] = useState(false)
  const data = routineFor(answers)
  function show() {
    panel.current?.showModal()
    countStep('routine')
    if (!picture && !failed)
      void makeRoutine(data)
        .then(setPicture)
        .catch(() => setFailed(true))
  }

  return (
    <div className="routine-card" data-private>
      <button type="button" className="text-link" aria-haspopup="dialog" onClick={show}>
        <svg
          width="20"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 3h14v18l-7-5-7 5V3Z" />
        </svg>
        Bewaar mijn routinekaart
      </button>
      <dialog
        ref={panel}
        aria-labelledby="routine-card-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) panel.current?.close()
        }}
      >
        <div>
          <div className="sheet-head">
            <h2 id="routine-card-title">Jouw routinekaart</h2>
            <button
              type="button"
              className="icon-control"
              aria-label="Sluiten"
              onClick={() => panel.current?.close()}
            >
              <Close />
            </button>
          </div>
          {picture ? (
            <img
              src={picture}
              width={1080}
              height={1440}
              alt={['Ochtend', ...data.morning, 'Avond', ...data.evening, data.tip].join('. ')}
            />
          ) : failed ? (
            <div className="routine-fallback">
              <p>
                <b>Ochtend</b> {data.morning.join(' · ')}
              </p>
              <p>
                <b>Avond</b> {data.evening.join(' · ')}
              </p>
              <p>{data.tip}</p>
              <p>Maak een schermafbeelding om deze kaart te bewaren.</p>
            </div>
          ) : (
            <p role="status">Je kaart wordt gemaakt…</p>
          )}
          {picture && (
            <>
              <a className="action" download="MAUYI-mijn-routine.png" href={picture}>
                Download mijn kaart
              </a>
              <p>Op je telefoon kun je ook de afbeelding ingedrukt houden om haar op te slaan.</p>
            </>
          )}
        </div>
      </dialog>
    </div>
  )
}
