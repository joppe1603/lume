'use client'

import { campaignThumb, campaignViews } from '@/lib/collectie/campaign'
import Image from 'next/image'
import { useRef, useState, useEffect, type MouseEvent, type KeyboardEvent, type TouchEvent } from 'react'
import { Close, Zoom } from '@/components/mauyi/icons'
import { UsageToggle } from '@/components/collectie/UsageToggle'

import { useOffer } from './Offer'

const singleViews = [
  {
    src: '/jelly/flacon-en-doos.webp',
    label: 'Flacon en doos',
    alt: 'Voorkant van de witte MAUYI-verpakking en glazen pipetflacon',
  },
  {
    src: '/jelly/druppel.webp',
    label: 'Textuur',
    alt: 'Een transparante druppel aan het uiteinde van een pipet',
  },
  {
    src: '/jelly/in-de-hand.webp',
    label: 'In de hand',
    alt: 'De flacon van 30 ml tussen duim en wijsvinger',
  },
  { src: '/jelly/aanbrengen.webp', label: 'Aanbrengen', alt: 'Een dun laagje gel op de wang' },
  {
    src: '/jelly/achterzijde.webp',
    label: 'Achterzijde',
    alt: 'De ingrediënten en productgegevens op de achterkant van de verpakking',
  },
]

const pairedViews = [
  {
    src: '/jelly/duo.webp',
    label: 'Duo',
    alt: 'Twee glazen flacons Jelly Serum van elk 30 ml op een glazen plank',
  },
  singleViews[0],
  singleViews[1],
  singleViews[3],
  singleViews[4],
]

const trioView = { src: '/jelly/trio.webp', label: 'Trio', alt: 'Drie flacons Jelly Serum van elk 30 ml' }
const routineView = {
  src: '/jelly/routine-set.webp',
  label: 'De routine',
  alt: 'Reinigingsmelk, één flacon Jelly Serum en dagcrème',
}
const milkView = {
  src: '/jelly/reinigingsmelk.webp',
  label: 'Reinigingsmelk',
  alt: 'De witte pompflacon met 190 ml reinigingsmelk',
}
const creamView = { src: '/jelly/dagcreme.webp', label: 'Dagcrème', alt: 'De dagcrème van 50 ml met doosje' }

type View = (typeof singleViews)[number]
export default function ProductGallery({ photos, campaign }: {
  photos?: View[]
  campaign?: { photo: string; product: string }
} = {}) {
  const { duo, trio, extras, pack } = useOffer()
  const main = trio ? trioView : duo ? pairedViews[0] : singleViews[0]
  const standard = trio ? [trioView, ...pairedViews.slice(1)] : duo ? pairedViews : singleViews
  const base =
    photos ??
    (extras === 'none'
      ? standard
      : extras === 'both'
        ? [pack === 'single' ? routineView : main, milkView, creamView, singleViews[0], singleViews[4]]
        : [main, extras === 'milk' ? milkView : creamView, singleViews[1], singleViews[3], singleViews[4]])
  const source = photos ? campaign : { photo: '/ontwerpen/jelly-serum.webp', product: 'MAUYI Jelly Serum' }
  const scenes = source ? campaignViews(source.photo, source.product) : []
  const views = [base[0], ...scenes.map(({ src, title, alt }) => ({ src, label: title, alt })), ...base.slice(1)]
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [opened, setOpened] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)
  const current = views[active] ?? views[0]

  useEffect(() => {
    setActive(0)
    setZoomed(false)
  }, [pack, extras])

  function toggleZoom(event: MouseEvent<HTMLButtonElement>) {
    const button = event.currentTarget
    const viewport = button.parentElement
    const img = button.querySelector('img')
    if (!viewport || !img) return
    const rect = img.getBoundingClientRect()
    // Keep an early tap while the selected photo is still decoding.
    const width = img.naturalWidth || rect.width
    const height = img.naturalHeight || rect.height
    const scale = Math.min(rect.width / width, rect.height / height)
    const x = event.detail && scale
      ? 0.5 + (event.clientX - rect.left - rect.width / 2) / (width * scale)
      : 0.5
    const y = event.detail && scale
      ? 0.5 + (event.clientY - rect.top - rect.height / 2) / (height * scale)
      : 0.5
    setZoomed(!zoomed)
    requestAnimationFrame(() => {
      viewport.scrollLeft = zoomed ? 0 : x * viewport.scrollWidth - viewport.clientWidth / 2
      viewport.scrollTop = zoomed ? 0 : y * viewport.scrollHeight - viewport.clientHeight / 2
    })
  }

  function select(index: number) {
    setActive((index + views.length) % views.length)
    setZoomed(false)
  }

  function onKey(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      select(active + (event.key === 'ArrowRight' ? 1 : -1))
    }
  }

  function touchStart(event: TouchEvent) {
    swiped.current = false
    const point = event.touches[0]
    start.current = event.touches.length === 1 && !zoomed ? { x: point.clientX, y: point.clientY } : null
  }

  function touchEnd(event: TouchEvent) {
    if (!start.current || !event.changedTouches.length) return
    const dx = event.changedTouches[0].clientX - start.current.x
    const dy = event.changedTouches[0].clientY - start.current.y
    start.current = null
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swiped.current = true
      select(active + (dx < 0 ? 1 : -1))
    }
  }

  function thumbnails() {
    return (
      <div className="product-thumbs" role="group" aria-label="Kies een beeld">
        {views.map((view, index) => (
          <button
            key={view.src}
            type="button"
            aria-pressed={index === active}
            aria-label={view.label}
            onClick={() => select(index)}
          >
            <Image unoptimized={view.src.startsWith("/kassa/")} src={campaignThumb(view.src)} alt="" width={84} height={96} sizes="84px" fetchPriority="low" />
          </button>
        ))}
      </div>
    )
  }

  return (
    <section className="product-gallery" aria-label="Productbeelden" onKeyDown={onKey}>
      <button
        type="button"
        className="gallery-stage"
        data-view={current.src.split('/').pop()}
        onTouchStart={touchStart}
        onTouchEnd={touchEnd}
        aria-haspopup="dialog"
        aria-label={current.label + ' vergroten'}
        onClick={(event) => {
          if (event.detail && swiped.current) return
          event.currentTarget.focus({ preventScroll: true })
          setOpened(true)
          dialog.current?.showModal()
        }}
      >
        <Image
          key={current.src}
          unoptimized={current.src.startsWith("/kassa/")}
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 800px) 100vw, 45vw"
          priority={active === 0}
        />
        <span className="gallery-lens">
          <Zoom />
        </span>
        <span className="sr-only" aria-live="polite">
          {current.label}, {active + 1} van {views.length}
        </span>
      </button>
      <UsageToggle model={scenes[1]} views={views} active={active} select={select} />
      {thumbnails()}
      <dialog
        ref={dialog}
        className="gallery-lightbox"
        aria-label="Vergrote productbeelden"
        onClose={() => {
          setOpened(false)
          setZoomed(false)
        }}
      >
        <div className="lightbox-head">
          <span aria-live="polite">
            {current.label} &nbsp; {active + 1} / {views.length}
          </span>
          <button
            type="button"
            aria-label="Sluiten"
            className="icon-control"
            onClick={() => dialog.current?.close()}
          >
            <Close />
          </button>
        </div>
        <div className="lightbox-scroll" key={current.src} onTouchStart={touchStart} onTouchEnd={touchEnd}>
          <button
            type="button"
            className={'lightbox-image' + (zoomed ? ' enlarged' : '')}
            onClick={(event) => {
              if (!event.detail || !swiped.current) toggleZoom(event)
            }}
            aria-label={zoomed ? 'Uitzoomen' : 'Verder inzoomen'}
          >
            {opened && <Image src={current.src} alt={current.alt} width={1300} height={1450} unoptimized loading="eager" />}
          </button>
        </div>
        {thumbnails()}
      </dialog>
    </section>
  )
}

export function ProductTargets() {
  useEffect(() => {
    function reveal() {
      const hash = window.location.hash
      if (!['#formule', '#ingredienten', '#levering', '#bezorging', '#proefbestelling'].includes(hash)) return
      const panel = document.getElementById(hash.slice(1))?.closest('details')
      if (!panel) return
      panel.open = true
      requestAnimationFrame(() => panel.scrollIntoView({ block: 'start' }))
    }
    reveal()
    window.addEventListener('hashchange', reveal)
    return () => window.removeEventListener('hashchange', reveal)
  }, [])
  return null
}
