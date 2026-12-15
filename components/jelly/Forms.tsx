'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { entryVia, gaEvent } from '@/lib/analytics'
import { jellyOffer, type JellyPack, type JellyExtras } from '@/lib/jelly'
import { countStep } from '@/lib/jelly-flow'
import { ShareDuo } from './Share'
import { Check } from '@/components/mauyi/icons'

export async function request(action: 'interest' | 'unsubscribe' | 'remember' | 'stop', values: object) {
  const response = await fetch('/api/jelly/' + action, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })
  const data = await response.json().catch(() => null)
  if (!response.ok || !data?.ok) {
    throw new Error(
      data?.message || data?.error || 'Het lukt nu niet. Probeer het over een paar minuten opnieuw.',
    )
  }
  return data
}

type SignupProps = {
  pack?: JellyPack
  extras?: JellyExtras
  source?: string
  intro?: string
  id?: string
}

export function InterestForm({
  source,
  pack,
  extras = 'none',
  intro = 'Je krijgt één e-mail zodra je het Jelly Serum kunt bestellen.',
  id = 'j-email',
}: SignupProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [cancel, setCancel] = useState('')
  const [confirmed, setConfirmed] = useState(jellyOffer(pack || 'single', extras))
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const confirmation = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (cancel && confirmation.current) {
      confirmation.current.focus({ preventScroll: true })
      const rect = confirmation.current.getBoundingClientRect()
      if (rect.top < 70 || rect.bottom > window.innerHeight)
        confirmation.current.scrollIntoView({ block: 'center' })
    }
  }, [cancel])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email')).trim().toLowerCase()
    const placement = source || 'product'
    const via = entryVia() || placement
    setBusy(true)
    setError('')
    try {
      const known = [
        'product',
        'serumtest',
        'menu',
        'home-balk',
        'home-final',
        'aankondiging',
        'hub-balk',
        'samen',
        'routine',
        'melk',
        'dagcreme',
      ]
      const form = known.includes(placement)
        ? placement
        : /^(gids-|journal-|vs-)/.test(placement)
          ? 'gids'
          : 'overig'
      const result = await request('interest', {
        email,
        consent: data.get('consent') === 'on',
        source: via,
        placement: form,
        pack,
        ...(extras !== 'none' ? { extras } : {}),
      })
      let token = result.token
      if (typeof token !== 'string' || !/^[a-f0-9]{52}$/.test(token)) {
        throw new Error('Controleer je aanmelding via hallo@mauyi.nl. We konden de afmeldlink niet maken.')
      }
      try {
        // Repeating a signup must not replace the first private cancellation link.
        if (sessionStorage.getItem('jelly-email')?.toLowerCase() === email) {
          token = sessionStorage.getItem('jelly-token') || token
        }
        sessionStorage.setItem('jelly-email', email)
        sessionStorage.setItem('jelly-token', token)
      } catch {
        /* The confirmation still works without browser storage. */
      }
      setConfirmed(jellyOffer(pack || 'single', extras))
      setCancel('/jelly/afmelden#' + token)
      countStep('form')
      gaEvent('generate_lead', {
        method: 'launch_list',
        form_placement: placement,
        via,
        page_path: location.pathname,
      })
    } catch (reason) {
      setError(
        reason instanceof TypeError
          ? 'Controleer je verbinding en probeer het opnieuw.'
          : reason instanceof Error
            ? reason.message
            : 'Aanmelden is niet gelukt. Probeer het opnieuw.',
      )
    } finally {
      setBusy(false)
    }
  }

  if (cancel)
    return (
      <div className="signup-success" role="status" tabIndex={-1} ref={confirmation}>
        <strong>
          <Check size={20} />
          Je staat op de lijst.
        </strong>
        <p>We mailen je zodra het Jelly Serum verkrijgbaar is.</p>
        <div className="signup-invite">
          {confirmed.extras !== 'none' || confirmed.trio ? (
            <>
              <p>
                {confirmed.contents} · €{confirmed.total} inclusief bezorging op één Nederlands adres.
              </p>
              <ShareDuo pack={confirmed.pack} extras={confirmed.extras} label="Deel je keuze" />
            </>
          ) : (
            <>
              <p>Wil je samen bestellen? Met het duo betaal je €47 per flacon, samen €94 op één adres.</p>
              <ShareDuo label="Stuur het duo door" />
            </>
          )}
        </div>
        <p>
          Bewaar je{' '}
          <a data-private href={cancel}>
            afmeldlink
          </a>
          . Eerder aangemeld? Gebruik dan je eerste link of mail{' '}
          <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>.
        </p>
      </div>
    )

  return (
    <form className="j-form" method="post" onSubmit={submit} aria-busy={busy}>
      {intro && <p>{intro}</p>}
      <label htmlFor={id}>E-mailadres</label>
      <input
        id={id}
        type="email"
        name="email"
        placeholder="jij@voorbeeld.nl"
        autoComplete="email"
        required
        maxLength={254}
        aria-describedby={error ? id + '-error' : undefined}
        onChange={() => {
          if (error) setError('')
        }}
      />
      <label className="j-check">
        <input type="checkbox" required name="consent" />
        <span>
          Ja, ik wil één e-mail bij de lancering. <Link href="/privacy">Privacybeleid</Link>
        </span>
      </label>
      {error && (
        <p role="alert" id={id + '-error'}>
          {error}
        </p>
      )}
      <button className="j-button" type="submit" disabled={!ready || busy}>
        {busy ? 'Je aanmelding wordt verwerkt…' : 'Mail me bij de lancering'}
      </button>
      <noscript>
        Zet JavaScript aan of mail <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a> om je aan te melden.
      </noscript>
    </form>
  )
}

export function Unsubscribe() {
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [reminder, setReminder] = useState(false)

  useEffect(() => {
    function checkLink() {
      const raw = location.hash.slice(1)
      setReminder(raw.startsWith('mail-'))
      const value = raw.replace(/^mail-/, '')
      setToken(/^[a-f0-9]{52}$/.test(value) ? value : '')
      setMessage('')
      setDone(false)
    }
    checkLink()
    window.addEventListener('hashchange', checkLink)
    return () => window.removeEventListener('hashchange', checkLink)
  }, [])

  async function remove() {
    if (busy || !token) return
    setBusy(true)
    try {
      await request(reminder ? 'stop' : 'unsubscribe', { token })
      try {
        if (sessionStorage.getItem('jelly-token') === token) {
          sessionStorage.removeItem('jelly-email')
          sessionStorage.removeItem('jelly-token')
        }
      } catch {
        /* Storage may be disabled. */
      }
      setDone(true)
      setMessage(
        reminder
          ? 'Je afmeldlink is verwerkt. Je bestelmails blijven gewoon komen.'
          : 'We hebben je afmeldlink verwerkt. Als je je meer dan eens hebt aangemeld, geldt de eerste afmeldlink.',
      )
    } catch {
      setMessage('Controleer je afmeldlink of mail ons via hallo@mauyi.nl. Dan helpen we je verder.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      {!done &&
        (token === '' ? (
          <p>
            Gebruik de volledige link uit je aanmeldbevestiging of mail{' '}
            <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>. Dan melden we je af.
          </p>
        ) : (
          <>
            <p>
              {reminder
                ? 'Wil je deze herinnering van MAUYI stopzetten? Je ontvangt nog wel de berichten over je bestelling.'
                : 'Wil je geen e-mail meer ontvangen zodra het Jelly Serum verkrijgbaar is?'}
            </p>
            <button className="j-button" type="button" disabled={!token || busy} onClick={remove}>
              {busy ? 'Bezig met afmelden…' : 'Meld me af'}
            </button>
            <noscript>
              Zet JavaScript aan of mail <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a> om je af te
              melden.
            </noscript>
          </>
        ))}
      <p role="status">{message}</p>
      {done && (
        <Link href="/" className="text-link">
          Terug naar de homepage
        </Link>
      )}
    </>
  )
}

export function EntrySource() {
  const [source, setSource] = useState('product')
  useEffect(() => {
    setSource(entryVia() || 'product')
  }, [])
  return <input type="hidden" name="via" value={source} />
}
