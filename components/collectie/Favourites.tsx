'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { jellyOffer, selectionPath } from '@/lib/jelly'
import Image from 'next/image'
import { catalogPicture } from '@/lib/collectie/atelier'
import { useSaved } from '@/components/jelly/KeepChoice'
import type { SearchPage } from '@/lib/page-search'
import { sheetControl } from '@/components/mauyi/sheetControl'
import { Close } from '@/components/mauyi/icons'
import './favorieten.css'

const STORE = 'mauyi-favorieten-v1'
const CHANGE = 'mauyi:favorieten'
const DURATION = 30 * 24 * 60 * 60 * 1000
type Favourite = { path: string; expires: number }
function read() {
  const raw = localStorage.getItem(STORE)
  if (!raw) return []
  let items: Favourite[] = []
  try {
    const data = JSON.parse(raw)
    if (Array.isArray(data))
      items = data.filter(
        (x) =>
          x &&
          typeof x.path === 'string' &&
          /^\/products\/[a-z0-9-]+(?:\?variant=[a-zA-Z0-9_-]+)?$/.test(x.path) &&
          Number.isSafeInteger(x.expires) &&
          x.expires > Date.now() &&
          x.expires <= Date.now() + DURATION,
      )
  } catch {
    items = []
  }
  if (!items.length) localStorage.removeItem(STORE)
  else if (JSON.stringify(items) !== raw) localStorage.setItem(STORE, JSON.stringify(items))
  return items
}
function useList() {
  const [list, set] = useState<Favourite[]>([])
  const [error, warn] = useState('')
  useEffect(() => {
    function refresh() {
      try {
        set(read())
      } catch {
        set([])
      }
    }
    refresh()
    const keys = ['storage', 'pageshow', CHANGE]
    keys.forEach((key) => window.addEventListener(key, refresh))
    return () => keys.forEach((key) => window.removeEventListener(key, refresh))
  }, [])
  function toggle(path: string, remove = false) {
    try {
      const current = read().filter((x) => x.path !== path)
      if (!remove) current.unshift({ path, expires: Date.now() + DURATION })
      if (current.length) localStorage.setItem(STORE, JSON.stringify(current))
      else localStorage.removeItem(STORE)
      warn('')
      set(current)
      window.dispatchEvent(new Event(CHANGE))
    } catch {
      warn('Je browser blokkeert opslag. Bewaar de link naar deze pagina.')
    }
  }
  return { list, toggle, error }
}
function Heart({ filled = false }: { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'}
    >
      <path
        d="M12 20.25C9.48 18.19 2.2 13.12 2.2 7.95A5.17 5.17 0 0 1 12 5.6a5.17 5.17 0 0 1 9.8 2.35c0 5.17-7.28 10.24-9.8 12.3Z"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
    </svg>
  )
}
export function SaveSelection({ paths, total }: { paths: string[]; total: number }) {
  const { list } = useList()
  const [failed, setFailed] = useState(false)
  const saved = paths.every((path) => list.some((x) => x.path === path))
  function save() {
    if (saved) return window.dispatchEvent(new Event('mauyi:open'))
    try {
      const current = read().filter((x) => !paths.includes(x.path))
      const add = paths.map((path) => ({ path, expires: Date.now() + DURATION }))
      localStorage.setItem(STORE, JSON.stringify([...add, ...current]))
      window.dispatchEvent(new Event(CHANGE))
      setFailed(false)
    } catch { setFailed(true) }
  }
  return <>
    <button type="button" onClick={save}>
      <Heart filled={saved} /><span>{saved ? 'Bekijk favorieten' : paths.length > 1 ? 'Bewaar beide' : 'Bewaar favoriet'}</span>
      <b aria-live="polite">€{total}</b>
    </button>
    {failed && <small role="alert">Je browser blokkeert het bewaren.</small>}
  </>
}
export function SaveFavourite({ path, name, compact = false }: { path: string; name: string; compact?: boolean }) {
  const { list, toggle, error } = useList()
  const active = list.some((x) => x.path === path)
  if (compact) return (
    <div className="mf-inline">
      <button type="button" aria-pressed={active} onClick={() => toggle(path, active)}>
        <Heart filled={active} />
        {active ? 'Bewaard' : 'Bewaar favoriet'}
        <span className="sr-only"> · {name}</span>
      </button>
      {active && <button type="button" onClick={() => window.dispatchEvent(new Event('mauyi:open'))}>
        Bekijk favorieten
      </button>}
      {error && <span role="alert">{error}</span>}
    </div>
  )
  return (
    <div className="mf-save">
      <button className="action" type="button" aria-pressed={active} onClick={() => toggle(path, active)}>
        <Heart filled={active} />
        {active ? 'Uit favorieten verwijderen' : 'Bewaar favoriet'}
        <span className="sr-only"> · {name}</span>
      </button>
      <div role="status">
        {error ||
          (active ? (
            <button
              type="button"
              className="text-link"
              onClick={() => window.dispatchEvent(new Event('mauyi:open'))}
            >
              Bekijk mijn favorieten
            </button>
          ) : (
            '30 dagen op dit apparaat'
          ))}
      </div>
    </div>
  )
}
const originals: Record<string, [string,string,string]> = {
  '/products/jelly-serum': ['Jelly Serum','30 ml','flacon-en-doos'],
  '/products/reinigingsmelk': ['Reinigingsmelk','190 ml','reinigingsmelk'],
  '/products/dagcreme': ['Dagcrème','50 ml','dagcreme-pomp'],
  '/products/dagcreme?variant=moisturising-day-cream-2': ['Dagcrème','50 ml','dagcreme-pomp'],
}
function resolve(page: SearchPage | undefined, path: string) {
  if (originals[path]) {
    const [name,size,photo] = originals[path]
    return {path,name,size,image: catalogPicture(photo),detail:size,variant:'',swatch:undefined}
  }
  if (!page?.photo) return
  const base = page.path === '/products/dagcreme' ? '/ontwerpen/dagcreme.webp' : page.photo
  if (!base.startsWith('/ontwerpen/')) return
  const option = path.split('?variant=')[1]
  const n = option ? (page.options?.findIndex((o) => o.id === option) ?? -1) : 0
  if (n < 0) return
  const image = n > 0 ? base.replace('.webp', '-v' + (n + 1) + '.webp') : base
  const name = page.label.split(' · ')[0]
  const choice = page.options?.[n]
  const size = choice?.size || page.size
  const variant = choice?.label
    .split(' · ')
    .filter((part) => part !== size)
    .join(' · ')
  const detail = [variant, size].filter(Boolean).join(' · ') || 'Productgids'
  return { path, image: catalogPicture(image), name, detail, size, variant, swatch: choice?.swatch }
}

export function Favourites({ pages }: { pages: SearchPage[] }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [ready, setReady] = useState(false)
  const [picked, setPicked] = useState<string[]>([])
  const { saved, write, error: setError } = useSaved()
  const { list, toggle, error } = useList()
  const picks = Array.from(new Set(list.map((item) => item.path))).flatMap((path) => {
    const row = resolve(
      pages.find((p) => p.path === path.split('?')[0]),
      path,
    )
    return row ? [row] : []
  })
  const selected = picked.flatMap((path) => picks.filter((x) => x.path === path))
  const ordered = [...selected, ...picks.filter((x) => !selected.includes(x))]
  const pair = ordered.length > 1 ? ordered.slice(0, 2) : []
  const rest = ordered.slice(pair.length)
  const remove = (path: string) => {
    ref.current?.querySelector<HTMLButtonElement>('.sheet-head button')?.focus()
    toggle(path, true)
  }
  const offer = saved ? jellyOffer(saved.pack, saved.extras) : null
  const n = picks.length + (offer ? 1 : 0)
  useEffect(() => {
    setReady(true)
    const show = () => ref.current?.showModal()
    window.addEventListener('mauyi:open', show)
    return () => window.removeEventListener('mauyi:open', show)
  }, [])
  const close = () => ref.current?.close()
  return (
    <>
      <button
        type="button"
        className="icon-control mf-heart"
        aria-label={'Bewaard, ' + n}
        aria-haspopup="dialog"
        {...sheetControl('ma-saved')}
        onClick={(e) => {
          e.preventDefault()
          e.currentTarget.focus({ preventScroll: true })
          ref.current?.showModal()
        }}
      >
        <Heart filled={n > 0} />
        {n > 0 && <span>{n}</span>}
      </button>
      <dialog
        className="shop-sheet mf-drawer"
        id="ma-saved"
        ref={ref}
        aria-labelledby="mf-title"
        onClose={() => setPicked([])}
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
      >
        <div className="sheet-content">
          <div className="sheet-head">
            <span id="mf-title">Bewaard</span>
            <button
              type="button"
              className="icon-control"
              aria-label="Bewaarde producten sluiten"
              {...sheetControl('ma-saved', 'close')}
              onClick={close}
            >
              <Close />
            </button>
          </div>
          <p>
            {!ready
              ? 'Je bewaarde keuzes worden geladen.'
              : n
                ? '30 dagen bewaard op dit apparaat.'
                : 'Bewaar een product of set om hier later verder te gaan.'}
          </p>
          <div role="status">{error || setError}</div>
          {offer && (
            <div className="mf-kept">
              <a onClick={close} href={selectionPath(offer.pack, offer.extras, 'bewaard') + '#verkrijgbaar'}>
                <img src={offer.image} width={90} height={105} alt="" />
                <span>
                  {offer.contents}
                  <small>Bekijk mijn keuze · €{offer.total}</small>
                </span>
              </a>
              <button className="text-link" type="button" onClick={() => write(null)}>
                Verwijder mijn keuze
              </button>
            </div>
          )}
          {pair.length > 0 && (
            <section aria-labelledby="mf-compare-title" className="mf-compare">
              <h2 id="mf-compare-title">Vergelijk producten</h2>
              <div className="mf-columns">
                {pair.map((x, i) => (
                  <div className="mf-kept" key={i}>
                    {rest.length > 0 && (
                      <select
                        aria-label={
                          'Wissel ' + (i === 0 ? 'links' : 'rechts') + ' · ' + x.name + ' ' + x.detail
                        }
                        value=""
                        onChange={(e) =>
                          setPicked(pair.map((item, k) => (k === i ? e.target.value : item.path)))
                        }
                      >
                        <option value="" disabled>
                          Wissel product
                        </option>
                        {rest.map((item) => (
                          <option key={item.path} value={item.path}>
                            {item.name} · {item.detail}
                          </option>
                        ))}
                      </select>
                    )}
                    <a href={x.path} onClick={close}>
                      <Image src={x.image} alt="" width={180} height={225} loading="lazy" />
                      <span>{x.name}</span>
                      <small>
                        {x.variant && (
                          <span>
                            {x.swatch && <i aria-hidden="true" style={{ backgroundColor: x.swatch }} />}
                            {x.variant}
                          </span>
                        )}
                        {x.size && <span>{x.size}</span>}
                      </small>
                    </a>
                    <button
                      type="button"
                      className="text-link"
                      aria-label={'Verwijder ' + x.name + ' ' + x.detail}
                      onClick={() => remove(x.path)}
                    >
                      Verwijder
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
          {rest.map((x) => (
            <div className="mf-kept" key={x.path}>
              <a href={x.path} onClick={close}>
                <Image src={x.image} alt="" width={90} height={105} loading="lazy" />
                <span>
                  {x.name}
                  <small>{x.detail}</small>
                </span>
              </a>
              <button
                type="button"
                className="text-link"
                aria-label={'Verwijder ' + x.name + ' ' + x.detail}
                onClick={() => remove(x.path)}
              >
                Verwijder
              </button>
            </div>
          ))}
          <Link href="/shop" className="action" onClick={close}>
            Bekijk de collectie
          </Link>
        </div>
      </dialog>
    </>
  )
}
