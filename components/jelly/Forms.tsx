'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { entryVia } from '@/lib/analytics'

export async function request(action: 'unsubscribe' | 'remember' | 'stop', values: object) {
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
    const update = () => setSource(entryVia() || 'product')
    update()
    window.addEventListener('mauyi:consent-updated', update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener('mauyi:consent-updated', update)
      window.removeEventListener('storage', update)
    }
  }, [])
  return <input type="hidden" name="via" value={source} />
}
