'use client'

import { useState, useEffect, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

type State = 'idle' | 'loading' | 'done' | 'error'

export default function UnsubscribeContent() {
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [state, setState] = useState<State>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const value = searchParams.get('email')
    if (value) setEmail(value)
  }, [searchParams])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (state === 'loading') return
    setErrorMsg('')
    setState('loading')
    try {
      const res = await fetch('/api/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setErrorMsg(data.error ?? 'Het afmelden is niet gelukt. Probeer het nog een keer.')
        setState('error')
        return
      }
      setState('done')
    } catch {
      setErrorMsg('Controleer je verbinding en probeer het opnieuw.')
      setState('error')
    }
  }

  return (
    <main className="j-page">
      <h1>{state === 'done' ? 'Afmelding verwerkt' : 'Afmelden voor de wachtlijst'}</h1>
      {state === 'done' ? (
        <p role="status">Je verzoek om je van de eerdere MAUYI-wachtlijst af te melden is verwerkt.</p>
      ) : (
        <>
          <p>Vul het adres in waarmee je je hebt aangemeld voor de eerdere wachtlijst van MAUYI.</p>
          <form className="j-form" onSubmit={handleSubmit}>
            <label htmlFor="oude-lijst">E-mailadres</label>
            <input
              id="oude-lijst"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            {state === 'error' && <p role="alert">{errorMsg}</p>}
            <button className="action" disabled={state === 'loading'}>
              {state === 'loading' ? 'Bezig met afmelden…' : 'Meld me af'}
            </button>
          </form>
        </>
      )}
      <p>
        Voor het lanceringsbericht van het Jelly Serum gebruik je de afmeldlink van je aanmelding. Link kwijt?
        Mail <a href="mailto:hallo@mauyi.nl?subject=Afmelden%20Jelly%20Serum">hallo@mauyi.nl</a>.
      </p>
      <Link href="/" className="text-link">
        Naar de homepage
      </Link>
    </main>
  )
}
