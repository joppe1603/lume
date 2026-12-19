'use client'

import { campaignViews } from '@/lib/collectie/campaign'
import { designViews, studioViews } from '@/lib/collectie/atelier'
import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { pictureSrc } from '@/lib/collectie/beeld'
import { studioFraming } from './studio-uitsnede'
import './kaartbeeld.css'

const originals: Record<string, [string, string]> = {
  'flacon-en-doos': ['in-de-hand', 'in de hand'],
  reinigingsmelk: ['reinigingsmelk-gebruik', 'bij de wastafel'],
  'dagcreme-pomp': ['dagcreme-textuur', 'met de textuur van de crème'],
}

type Props = { leading?: boolean; href: string; photo: string; label: string; children: ReactNode }

function cardPhoto(src: string) {
  const smaller = src.replace(/\.webp$/, '-card.webp')
  return {
    src: smaller,
    srcSet: smaller + ' 480w, ' + src + ' 960w',
    sizes: '(max-width: 730px) 45vw, (max-width: 1050px) 30vw, (max-width: 1600px) 22vw, 360px',
    width: 480,
    height: 600,
  }
}

export function Kaartbeeld({ href, photo, label, children, leading = false }: Props) {
  const design = photo.startsWith('/ontwerpen/')
  const [front, back] = studioViews(photo, label)
  const title = design ? 'Verpakkingsontwerp van MAUYI ' + label : 'MAUYI ' + label
  const source = design ? photo : '/ontwerpen/' + href.split(/[?#]/)[0].split('/').pop() + '.webp'
  const [still, model] = campaignViews(source, label)
  const [unavailable, setUnavailable] = useState('')
  const hero = still?.title === 'Campagne' && still.src !== unavailable ? still : undefined
  const primary = useRef<HTMLImageElement>(null)
  const heroSrc = hero?.src
  // A fast failure can arrive before React has attached the error handler.
  useEffect(() => {
    const img = primary.current
    if (heroSrc && img?.complete && !img.naturalWidth) setUnavailable(heroSrc)
  }, [heroSrc])
  const alternate = (hero && model) || back || (design
    ? designViews(photo, label).find((view) => view.title === 'In het licht')
    : originals[photo] && { src: pictureSrc(originals[photo][0]), alt: title + ' ' + originals[photo][1] })
  const [active, setActive] = useState(false)
  const [image, setImage] = useState<'idle' | 'loading' | 'ready' | 'failed'>('idle')
  const intent = useRef({ pointer: false, keyboard: false })
  const timer = useRef<number>()
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function change(source: keyof typeof intent.current, inside: boolean) {
    intent.current[source] = inside
    window.clearTimeout(timer.current)
    if (!intent.current.pointer && !intent.current.keyboard) {
      setActive(false)
      return
    }
    if (!alternate || image === 'failed' || active) return
    // Let the pointer or Tab pass over other cards without fetching their photos.
    timer.current = window.setTimeout(() => {
      setImage((state) => (state === 'idle' ? 'loading' : state))
      setActive(true)
    }, 170)
  }

  return (
    <Link
      href={href}
      className="mc-product"
      prefetch={false}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' && window.matchMedia('(any-hover: hover)').matches)
          change('pointer', true)
      }}
      onPointerLeave={() => change('pointer', false)}
      onPointerCancel={() => change('pointer', false)}
      onFocus={(event) => {
        if (event.currentTarget.matches(':focus-visible')) change('keyboard', true)
      }}
      onBlur={() => change('keyboard', false)}
    >
      <span
        className={'mc-image ' + (design ? 'mc-printed' : 'mc-original')}
        data-photo={hero ? 'campagne' : front ? 'studio' : design ? 'ontwerp' : photo}
        aria-hidden="true"
      >
        <img
          key={hero?.src ?? photo}
          ref={primary}
          {...(hero ? cardPhoto(hero.src) : {
            src: front?.src ?? pictureSrc(photo),
            style: studioFraming(front?.src),
            width: front ? 1500 : 696,
            height: front ? 1990 : 870,
          })}
          onError={hero ? () => setUnavailable(hero.src) : undefined}
          alt={hero?.alt ?? front?.alt ?? title}
          loading={leading ? 'eager' : 'lazy'}
          fetchPriority={leading ? 'high' : undefined}
          decoding="async"
        />
        {alternate && (image === 'loading' || image === 'ready') && (
          <span className="mc-second-view" data-visible={active && image === 'ready'}>
            <img
              key={alternate.src}
              {...(hero && model ? cardPhoto(model.src) : { src: alternate.src, width: 696, height: 870 })}
              alt={alternate.alt}
              decoding="async"
              onLoad={() => setImage('ready')}
              onError={() => setImage('failed')}
            />
          </span>
        )}
      </span>
      {children}
    </Link>
  )
}
