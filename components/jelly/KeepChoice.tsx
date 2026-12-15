'use client'

import { useEffect, useState, type FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  PRODUCTS,
  jellyOffer,
  readSelection,
  selectionPath,
  type JellyPack,
  type JellyExtras,
} from '@/lib/jelly'
import { countStep } from '@/lib/jelly-flow'
import { request } from './Forms'
import './saved.css'

const KEY = 'mauyi-bewaard-v1'
const expiry = 30 * 24 * 60 * 60 * 1000
type Selection = { pack: JellyPack; extras: JellyExtras }

export function useSaved() {
  const [saved, set] = useState<Selection | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    function read() {
      setError('')
      try {
        const raw = localStorage.getItem(KEY)
        if (!raw) return set(null)
        const data = JSON.parse(raw)
        const value = readSelection(data?.pack, data?.extras)
        if (
          !data ||
          value.pack !== data.pack ||
          value.extras !== data.extras ||
          !Number.isSafeInteger(data.expires) ||
          data.expires <= Date.now() ||
          data.expires > Date.now() + expiry
        ) {
          localStorage.removeItem(KEY)
          return set(null)
        }
        set(value)
      } catch {
        set(null)
      }
    }
    read()
    window.addEventListener('mauyi:set', read)
    window.addEventListener('storage', read)
    window.addEventListener('pageshow', read)
    document.addEventListener('visibilitychange', read)
    return () => {
      window.removeEventListener('mauyi:set', read)
      window.removeEventListener('storage', read)
      window.removeEventListener('pageshow', read)
      document.removeEventListener('visibilitychange', read)
    }
  }, [])
  function write(next: Selection | null) {
    try {
      if (next) {
        localStorage.setItem(KEY, JSON.stringify({ ...next, expires: Date.now() + expiry }))
        countStep('save')
      } else localStorage.removeItem(KEY)
      set(next)
      window.dispatchEvent(new Event('mauyi:set'))
      setError('')
    } catch {
      setError(
        next
          ? 'Je browser kan dit niet bewaren. Kopieer de link uit de adresbalk om je keuze terug te vinden.'
          : 'Verwijderen is niet gelukt. Controleer de opslaginstellingen van je browser.',
      )
    }
  }
  return { saved, write, error }
}

function Bookmark({ filled }: { filled: boolean }) {
  return (
    <svg
      width="20"
      height="22"
      aria-hidden="true"
      focusable="false"
      fill={filled ? 'currentColor' : 'none'}
      viewBox="0 0 20 24"
    >
      <path d="M4 3.5h12v17l-6-4-6 4z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.55" />
    </svg>
  )
}

function SavedEmail({ pack, extras }: Selection) {
  const [busy, setBusy] = useState(false)
  const [token, setToken] = useState('')
  const [message, setMessage] = useState('')
  const [sentChoice, setChoice] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy || token) return
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setMessage('')
    const choice = jellyOffer(pack, extras)
    try {
      const data = await request('remember', {
        email: String(form.get('ma-email') || '').trim(),
        pack,
        extras,
        consent: form.get('ma-opt') === 'yes',
      })
      if (!/^[a-f0-9]{52}$/.test(data.token)) throw new Error()
      setChoice(choice.contents)
      setToken(data.token)
    } catch {
      setMessage('Niet bewaard. Controleer je e-mailadres en probeer het later opnieuw.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <details className="saved-email" data-private>
      <summary>Mail me mijn keuze morgen</summary>
      {token ? (
        <p role="status">
          Verzoek verwerkt voor {sentChoice}. Bij meerdere verzoeken geldt je eerste afmeldlink.{' '}
          <a data-private href={'/jelly/afmelden#mail-' + token}>
            Afmelden
          </a>
        </p>
      ) : (
        <form method="post" className="j-form" onSubmit={submit} aria-busy={busy}>
          <label htmlFor="ma-email">E-mailadres</label>
          <input id="ma-email" name="ma-email" type="email" autoComplete="email" maxLength={254} required />
          <label className="j-check">
            <input type="checkbox" name="ma-opt" value="yes" required />{' '}
            <span>
              Ja, mail mij morgen één keer over {jellyOffer(pack, extras).contents} als ik nog niet heb
              besteld. <Link href="/privacy">Privacy</Link>
            </span>
          </label>
          <button type="submit" className="j-button" disabled={busy}>
            {busy ? 'Even geduld…' : 'Vraag mijn herinnering aan'}
          </button>
          {message && <p role="alert">{message}</p>}
        </form>
      )}
    </details>
  )
}

export function KeepChoice({
  pack,
  extras,
  reminders,
  primary = false,
}: Selection & { reminders: boolean; primary?: boolean }) {
  const { saved, write, error } = useSaved()
  const same = saved?.pack === pack && saved?.extras === extras
  return (
    <div className={primary ? 'saved-choice ma-save-primary' : 'saved-choice'}>
      <button
        type="button"
        className={primary ? 'bookmark action' : 'bookmark'}
        aria-pressed={same}
        onClick={() => write(same ? null : { pack, extras })}
      >
        <Bookmark filled={same} />
        <span>
          {same ? 'Verwijder bewaarde keuze' : saved ? 'Vervang bewaarde keuze' : 'Bewaar mijn keuze'}
        </span>
      </button>
      <div role="status" aria-live="polite">
        {error ? (
          <p>{error}</p>
        ) : same ? (
          <p>Je keuze is op dit apparaat bewaard.</p>
        ) : saved ? (
          <p>
            <a href={selectionPath(saved.pack, saved.extras, 'bewaard') + '#verkrijgbaar'}>
              Bekijk je vorige keuze
            </a>
          </p>
        ) : primary ? (
          <p>30 dagen op dit apparaat. Zonder e-mail.</p>
        ) : null}
      </div>
      {!primary && reminders && <SavedEmail pack={pack} extras={extras} />}
    </div>
  )
}

export function SavedOnReturn() {
  const { saved, write, error } = useSaved()
  if (!saved) return null
  const offer = jellyOffer(saved.pack, saved.extras)
  const photos =
    saved.extras === 'both' && saved.pack === 'single'
      ? [offer.image]
      : [offer.image, ...offer.selected.map((id) => PRODUCTS[id].image)]
  return (
    <aside className="saved-return" aria-label="Op dit apparaat bewaard">
      <div className="saved-photo">
        {photos.map((src) => (
          <Image key={src} src={src} alt="" width={148} height={148} unoptimized />
        ))}
      </div>
      <div className="saved-caption">
        <h2>Hier was je gebleven.</h2>
        <p>
          {offer.contents} · €{offer.total}
        </p>
      </div>
      <div className="saved-buttons">
        <Link prefetch={false} className="action" href={selectionPath(saved.pack, saved.extras, 'bewaard') + '#verkrijgbaar'}>
          Bekijk mijn keuze
        </Link>
        <button type="button" onClick={() => write(null)} aria-label="Verwijder bewaarde keuze">
          Verwijder
        </button>
        {error && <p role="alert">{error}</p>}
      </div>
    </aside>
  )
}
