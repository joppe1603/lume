'use client'

import Link from 'next/link'
import { useState, useRef, useEffect } from 'react'
import { PackShot } from '@/components/collectie/Pack'
import type { Tree, Suggestion } from '@/lib/collectie/keuze'

const images = [0, 3, 6, 5, 8, 2, 7]
const help = [
  'Van melk tot serum',
  'Van wasdag tot styling',
  'Douche, bad en verzorging',
  'Teint, ogen en lippen',
  'Sets voor gezicht, haar en bad',
  'Kaarsen en geuren',
  'Een kleine toilettas',
]
function FinderScene({ index }: { index: number }) {
  // Match the advice sections’ 304% crop, with a discoverable image in the initial HTML.
  return (
    <span className="mf-scene" aria-hidden="true">
      <img
        src="/_next/image?url=%2Fcollectie%2Fritueel.webp&w=1200&q=75"
        width={1200}
        height={1200}
        alt=""
        loading="eager"
        fetchPriority="high"
        decoding="async"
        style={{ left: (index % 3) * -102 + '%', top: Math.floor(index / 3) * -102 + '%' }}
      />
    </span>
  )
}

function keyFor(option: Suggestion) {
  const variant = option.href.split('?variant=')[1]
  return option.slug + (variant ? '~' + variant : '')
}
function Also({ result }: { result: Suggestion }) {
  const match = result.match
  if (!match) return null
  return (
    <Link className="mf-combo" href={match.href} prefetch={false}>
      <PackShot photo={match.photo} />
      <span>
        <small>
          {match.style === 'large'
            ? 'Voor thuis'
            : match.style === 'scent'
              ? 'In dezelfde geurrichting'
              : 'Losse producten combineren'}
        </small>
        <strong>
          {match.name}
          {match.detail ? ' · ' + match.detail : ''}
        </strong>
      </span>
      <span className="text-link">Bekijk</span>
    </Link>
  )
}
export default function Finder({ tree }: { tree: Tree }) {
  const [trail, setTrail] = useState<string[]>([])
  const [copied, setCopied] = useState<'idle' | 'copy' | 'manual'>('idle')
  const title = useRef<HTMLHeadingElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const group = tree.find((g) => g.slug === trail[0])
  const aim = group?.aims.find((a) => a.id === trail[1])
  const picked = aim?.options.find((o) => keyFor(o) === trail[2])
  const step = picked ? 3 : aim ? 2 : group ? 1 : 0
  useEffect(() => {
    // This selection is local to the URL fragment. It is never a customer profile.
    function restore() {
      const segments = window.location.hash.slice(1).split('/').filter(Boolean).slice(0, 3)
      setTrail(segments)
      if (segments.length === 1 && tree.some(item => item.slug === segments[0])) {
        requestAnimationFrame(() => {
          if ((panel.current?.getBoundingClientRect().top ?? 100) < 64)
            panel.current?.scrollIntoView({ block: 'start' })
        })
      }
      setCopied('idle')
    }
    restore()
    window.addEventListener('hashchange', restore)
    window.addEventListener('popstate', restore)
    return () => {
      window.removeEventListener('hashchange', restore)
      window.removeEventListener('popstate', restore)
    }
  }, [tree])
  function go(next: string[]) {
    const fragment = next.length ? '#' + next.join('/') : ''
    window.history.pushState(window.history.state, '', location.pathname + location.search + fragment)
    setTrail(next)
    setCopied('idle')
    requestAnimationFrame(() => {
      if ((panel.current?.getBoundingClientRect().top ?? 100) < 64)
        panel.current?.scrollIntoView({ block: 'start' })
      title.current?.focus({ preventScroll: true })
    })
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied('copy')
    } catch {
      setCopied('manual')
    }
  }
  const options = aim
    ? aim.options.map((o) => [keyFor(o), o.label])
    : group
      ? group.aims.map((a) => [a.id, a.label])
      : tree.map((g) => [g.slug, g.label])
  const question = picked ? picked.name : aim ? aim.question : group ? 'Wat zoek je?' : 'Waar begin je?'
  const context = [group?.label, aim?.label].filter(Boolean).join(' · ')
  return (
    <div ref={panel} id={group?.slug} className={'mf-flow' + (picked ? ' mf-result' : '')}>
      <div className="mf-art" key={picked?.href || group?.slug || 'all'}>
        {picked ? (
          <PackShot photo={picked.image} name={picked.name} eager />
        ) : (
          <FinderScene index={group ? images[group.image] : 4} />
        )}
      </div>
      <div className="mf-sheet">
        <div className="mf-head">
          <small>{picked ? 'Jouw keuze' : 'Keuzehulp · ' + (step + 1) + ' van 3'}</small>
          {!!step && (
            <button type="button" className="text-link" onClick={() => go(trail.slice(0, step - 1))}>
              Vorige stap
            </button>
          )}
        </div>
        <div className="mf-progress" aria-hidden="true">
          <span style={{ width: (picked ? 100 : ((step + 1) * 100) / 3) + '%' }} />
        </div>
        {context && <p className="mf-context">{context}</p>}
        <h1 ref={title} tabIndex={-1}>
          {question}
        </h1>
        {picked ? (
          <>
            <p className="mf-detail">{picked.detail}</p>
            <p>{picked.note}</p>
            {picked.guide && <p className="mf-detail">{picked.guide === 'advice'
              ? 'In de gids vind je vergelijkbare producten.'
              : 'Je kiest en bestelt de producten apart.'}</p>}
            <Link className="action" href={picked.href} prefetch={false}>
              {picked.action}
            </Link>
            <Also result={picked} />
            <div className="mf-tools">
              <button type="button" className="text-link" onClick={() => go([])}>
                Opnieuw kiezen
              </button>
              <button type="button" className="text-link" onClick={copy} aria-live="polite">
                {copied === 'copy' ? 'Link gekopieerd' : 'Kopieer mijn keuze'}
              </button>
            </div>
            {copied === 'manual' && (
              <input
                readOnly
                aria-label="Link naar je keuze"
                onFocus={(e) => e.target.select()}
                value={window.location.href}
              />
            )}
          </>
        ) : (
          <>
            {!group && <p>Kies in drie stappen een product of stel je routine samen.</p>}
            <div key={context} className={'mf-options' + (options.length > 5 ? ' mf-pairs' : '')}>
              {options.map(([id, text], index) => (
                <button type="button" key={id} id={group ? undefined : id} onClick={() => go([...trail.slice(0, step), id])}>
                  <span>
                    {text}
                    {!group && <small>{help[index]}</small>}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="m6 3.5 4.5 4.5L6 12.5" />
                  </svg>
                </button>
              ))}
            </div>
            {group && (
              <Link className="text-link" href={'/shop/' + group.slug}>
                Bekijk de hele categorie
              </Link>
            )}
          </>
        )}
      </div>
    </div>
  )
}
