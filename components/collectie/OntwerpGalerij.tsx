'use client'

import { campaignThumb, campaignViews } from '@/lib/collectie/campaign'
import { designViews, studioViews } from '@/lib/collectie/atelier'
import Image from 'next/image'
import {
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react'
import { Close, Zoom } from '@/components/mauyi/icons'
import type { MatchingLink } from '@/lib/collectie'
import { PackShot } from './Pack'
import { UsageToggle } from './UsageToggle'
import { studioFraming } from './studio-uitsnede'
import './ontwerp-galerij.css'

type Photo = { src: string; title: string; alt: string; studio?: true }
type View = Photo | { title: string; inside: MatchingLink[] }
type Props = {
  photo: string
  name: string
  label: string
  inside: MatchingLink[]
  extra?: Photo
}

function Picture({ view, thumb = false, full = false, first = false }: {
  view: View
  thumb?: boolean
  full?: boolean
  first?: boolean
}) {
  if ('inside' in view) {
    return (
      <span className="mc-inbox">
        {view.inside.map((item) => (
          <PackShot
            key={item.href}
            photo={item.photo}
            name={thumb ? undefined : [item.name, item.detail].filter(Boolean).join(' · ')}
            sizes={thumb ? '44px' : '(max-width: 730px) 45vw, 330px'}
            full={full}
          />
        ))}
      </span>
    )
  }
  const campaign = view.src.startsWith('/kassa/')
  return (
    <span className="mc-image mc-printed" data-photo={view.studio ? 'studio' : 'ontwerp'}>
      <Image
        src={thumb ? campaignThumb(view.src) : view.src}
        unoptimized={campaign || full || !view.studio}
        style={campaign
          ? { transform: 'none', clipPath: 'none', objectFit: thumb ? 'cover' : 'contain', maskImage: 'none', width: '100%' }
          : view.studio ? studioFraming(view.src) : undefined}
        alt={thumb ? '' : view.alt}
        width={thumb ? 80 : campaign ? 960 : view.studio ? 1500 : 696}
        height={thumb ? 100 : campaign ? 1200 : view.studio ? 1990 : 870}
        sizes={thumb ? '80px' : '(max-width: 730px) 100vw, (max-width: 1380px) 48vw, 660px'}
        draggable={false}
        priority={first}
        loading={thumb ? 'lazy' : 'eager'}
        fetchPriority={thumb ? 'low' : 'high'}
        decoding="async"
      />
    </span>
  )
}

type Gesture = { id: number; x: number; y: number; sx: number; sy: number }

export default function OntwerpGalerij({ photo, name, label, inside, extra }: Props) {
  const product = [name, label].filter(Boolean).join(' · ')
  const studio = studioViews(photo, product)
  const campaign = campaignViews(photo, product)
  const concept = !studio.length && campaign.length > 0
  const views: View[] = studio.length && campaign.length
    ? [studio[0], ...campaign, ...studio.slice(1)]
    : [
        ...studio,
        { src: photo, title: 'Ontwerp', alt: 'MAUYI-verpakkingsontwerp voor ' + product },
        ...campaign,
        ...designViews(photo, product, inside.length > 0).filter(item => !concept || item.title !== 'In het licht'),
      ]
  if (extra) views.splice(views[views.length - 1].title === 'Etiket' ? views.length - 1 : views.length, 0, extra)
  if (inside.length) views.push({ title: 'In de set', inside })
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [opened, setOpened] = useState(false)
  const stage = useRef<HTMLButtonElement>(null)
  const viewer = useRef<HTMLDialogElement>(null)
  const film = useRef<HTMLDivElement>(null)
  const drag = useRef<Gesture | null>(null)
  const suppressClick = useRef(false)
  const view = views[active] || views[0]
  const original = 'studio' in view && view.studio
  const number = active + 1 + ' / ' + views.length
  const counter = (concept ? 'Concept · ' : studio.length ? view.title + ' · ' : '') + number
  const labelNow = view.title + ', ' + (active + 1) + ' van ' + views.length
  const src = 'src' in view ? view.src : photo

  function select(index: number) {
    const target = (index + views.length) % views.length
    setZoom(false)
    setActive(target)
    return target
  }

  function onKey(e: KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    const next =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? views.length - 1
          : e.key === 'ArrowRight'
            ? active + 1
            : e.key === 'ArrowLeft'
              ? active - 1
              : null
    if (next === null) return
    e.preventDefault()
    const index = select(next)
    if (film.current?.contains(e.target as Node)) {
      film.current.querySelectorAll('button')[index]?.focus({ preventScroll: true })
    }
  }

  function start(e: PointerEvent<HTMLButtonElement>) {
    drag.current = null
    suppressClick.current = false
    if (!e.isPrimary || e.button !== 0) return
    const el = e.currentTarget
    const panel = el.parentElement!
    if (el.hasPointerCapture(e.pointerId) === false) el.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: panel.scrollLeft, sy: panel.scrollTop }
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    const g = drag.current
    if (!g || g.id !== e.pointerId || !zoom || e.pointerType !== 'mouse') return
    const panel = e.currentTarget.parentElement!
    panel.scrollLeft = g.sx + g.x - e.clientX
    panel.scrollTop = g.sy + g.y - e.clientY
  }
  function end(e: PointerEvent<HTMLButtonElement>) {
    const g = drag.current
    drag.current = null
    if (!g || g.id !== e.pointerId) return
    const dx = e.clientX - g.x,
      dy = e.clientY - g.y
    suppressClick.current = Math.abs(dx) > 9 || Math.abs(dy) > 9
    if (!zoom && Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.3) select(active + (dx < 0 ? 1 : -1))
  }
  const gestures = {
    onPointerDown: start,
    onPointerMove: move,
    onPointerUp: end,
    onPointerCancel: () => {
      drag.current = null
    },
  }

  function open(e: MouseEvent<HTMLButtonElement>) {
    if (e.detail && suppressClick.current) return
    stage.current?.focus({ preventScroll: true })
    setOpened(true)
    viewer.current?.showModal()
  }
  function enlarge(e: MouseEvent<HTMLButtonElement>) {
    if (e.detail && suppressClick.current) return
    const button = e.currentTarget
    const panel = button.parentElement!
    const rect = button.getBoundingClientRect()
    const x = e.detail ? (e.clientX - rect.left) / rect.width : 0.5
    const y = e.detail ? (e.clientY - rect.top) / rect.height : 0.5
    setZoom(!zoom)
    requestAnimationFrame(() => {
      panel.scrollLeft = zoom ? 0 : x * button.offsetWidth - panel.clientWidth / 2
      panel.scrollTop = zoom ? 0 : y * button.offsetHeight - panel.clientHeight / 2
    })
  }
  function dismiss(e: MouseEvent<HTMLElement>) {
    if (e.target === e.currentTarget) viewer.current?.close()
  }

  return (
    <div
      className="mc-photos mg-gallery"
      data-studio={studio.length || concept ? 'true' : undefined}
      role="region"
      aria-label={'Productbeelden van ' + product}
      onKeyDown={onKey}
    >
      <button
        className="mc-zoom"
        type="button"
        ref={stage}
        aria-haspopup="dialog"
        aria-label={counter + '. Vergroot ' + (original ? 'de foto' : 'het ontwerp') + ' van ' + product}
        {...gestures}
        onClick={open}
      >
        <Picture key={src + view.title} view={view} first={active === 0} />
        <span className="mc-glass" aria-hidden="true">
          <Zoom size={20} />
        </span>
        <span className="mg-count" aria-hidden="true">
          {concept ? 'Concept · ' : studio.length > 0 && <span>{view.title} · </span>}
          {number}
        </span>
      </button>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {labelNow}
      </span>
      <UsageToggle model={campaign[1]} views={views} active={active} select={select} />
      <div role="group" aria-label="Productbeeld" className="mg-film" ref={film}>
        {views.map((item, i) => (
          <button
            type="button"
            key={item.title}
            title={item.title}
            aria-label={item.title}
            aria-pressed={i === active}
            onClick={() => select(i)}
          >
            <Picture view={item} thumb />
          </button>
        ))}
      </div>
      <dialog
        className="mc-viewer mg-view"
        ref={viewer}
        aria-label={'Productbeelden van ' + product}
        onClick={dismiss}
        onClose={() => {
          setZoom(false)
          setOpened(false)
          stage.current?.focus({ preventScroll: true })
        }}
      >
        <div className="mg-top">
          <span>
            {product}
            <small>{src.startsWith('/kassa/') ? view.title : original ? 'Verpakking' : 'Ontwerp'}</small>
          </span>
          <button type="button" aria-label="Vergroting sluiten" onClick={() => viewer.current?.close()}>
            <Close />
          </button>
        </div>
        <div className="mg-canvas" onClick={dismiss}>
          <button
            type="button"
            className={'mg-image' + (zoom ? ' mg-near' : '')}
            aria-label={zoom ? 'Uitzoomen' : 'Inzoomen'}
            {...gestures}
            onClick={enlarge}
          >
            {opened && <Picture key={src + view.title} view={view} full />}
          </button>
        </div>
        <div className="mg-controls">
          <button type="button" aria-label="Vorig beeld" onClick={() => select(active - 1)}>
            Vorige
          </button>
          <span aria-live="polite" aria-atomic="true">
            {view.title}
            <small>{number}</small>
          </span>
          <button type="button" aria-label="Volgend beeld" onClick={() => select(active + 1)}>
            Volgende
          </button>
        </div>
      </dialog>
    </div>
  )
}
