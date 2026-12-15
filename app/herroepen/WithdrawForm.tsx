'use client'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { merchant } from '@/lib/merchant'
import Link from 'next/link'

interface RequestFields {
  name: string
  order: string
  email: string
  items: string
  key: string
}
interface Confirmation {
  reference: string
  stamp: string
  text: string
}
export function WithdrawForm() {
  const [preview, setPreview] = useState<RequestFields | null>(null)
  const [receipt, setReceipt] = useState<Confirmation | null>(null)
  const [pending, setPending] = useState(false)
  const [problem, setProblem] = useState('')
  const [local, setLocal] = useState('')
  const spin = useRef(false),
    node = useRef<HTMLHeadingElement>(null)
  const before = useRef<RequestFields | null>(null)
  useEffect(() => {
    if (preview || receipt) node.current?.focus()
  }, [preview, receipt])
  useEffect(() => {
    if (!receipt) return
    const url = URL.createObjectURL(new Blob([receipt.text], { type: 'text/plain;charset=utf-8' }))
    setLocal(url)
    return () => URL.revokeObjectURL(url)
  }, [receipt])
  function review(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const val = (name: string) =>
      String(data.get(name) ?? '')
        .trim()
        .replace(/\s+/g, ' ')
    const values = { name: val('name'), order: val('order'), email: val('email'), items: val('items') }
    if (!values.name || !values.order || !values.email) {
      setProblem('Controleer je naam, bestelling en e-mailadres.')
      return
    }
    const prev = before.current
    const key =
      prev && Object.entries(values).every(([k, v]) => prev[k as keyof RequestFields] === v)
        ? prev.key
        : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join(
            '',
          )
    before.current = { ...values, key }
    setPreview(before.current)
    setProblem('')
  }
  async function confirm() {
    if (!preview || spin.current) return
    spin.current = true
    setPending(true)
    setProblem('')
    try {
      const res = await fetch('/api/jelly/withdraw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify(preview),
      })
      if (!res.ok) throw Error()
      const result = await res.json()
      if (
        !result.ok ||
        typeof result.text !== 'string' ||
        typeof result.stamp !== 'string' ||
        !/^MA-[A-F0-9]{16}$/.test(result.reference)
      )
        throw Error()
      setReceipt(result)
      before.current = null
      setPreview(null)
    } catch {
      setProblem(
        'De ontvangst kon niet worden bevestigd. Probeer opnieuw of mail je herroeping direct naar ' +
          merchant.contact +
          '. Bewaar een kopie.',
      )
    } finally {
      spin.current = false
      setPending(false)
    }
  }
  return (
    <section aria-labelledby="withdraw-title" data-private>
      <h2 tabIndex={-1} ref={node} id="withdraw-title">
        {receipt
          ? 'Herroeping ontvangen'
          : preview
            ? 'Controleer je herroeping'
            : 'Om welke bestelling gaat het?'}
      </h2>
      {!receipt && (
        <form
          onSubmit={review}
          hidden={!!preview}
          className="withdraw-fields"
          method="post"
          action="/herroepen"
        >
          <p>Vul je gegevens in. In de volgende stap controleer en bevestig je de melding.</p>
          <label>
            Je naam
            <input required name="name" autoComplete="name" maxLength={100} />
          </label>
          <label>
            Bestelnummer of andere herkenbare omschrijving
            <input name="order" required maxLength={100} autoComplete="off" />
          </label>
          <label>
            E-mailadres voor de bevestiging
            <input type="email" name="email" required autoComplete="email" maxLength={254} />
            <small>Gebruik als het kan het adres van je bestelling.</small>
          </label>
          <label>
            Welke producten? (optioneel)
            <input name="items" autoComplete="off" maxLength={160} />
            <small>Laat dit leeg voor de hele bestelling. Geen reden of medische gegevens invullen.</small>
          </label>
          <button className="action" type="submit">
            Controleer mijn melding
          </button>
          <p className="fine">
            Clamz gebruikt deze gegevens voor je herroeping. <Link href="/privacy">Privacyverklaring</Link>
          </p>
        </form>
      )}
      {preview && (
        <div className="withdraw-preview">
          <p>
            Ik herroep hierbij mijn aankoop bij Clamz voor onderstaande bestelling of de aangegeven producten.
          </p>
          <dl>
            {[
              ['Naam', preview.name],
              ['Bestelling', preview.order],
              ['Producten', preview.items || 'Hele bestelling'],
              ['Bevestiging naar', preview.email],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <button className="action" type="button" disabled={pending} onClick={confirm}>
            {pending ? 'Bezig met bevestigen…' : 'Herroeping bevestigen'}
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => {
              setPreview(null)
              setProblem('')
              requestAnimationFrame(() =>
                document.querySelector<HTMLInputElement>('.withdraw-fields input')?.focus(),
              )
            }}
          >
            Gegevens wijzigen
          </button>
        </div>
      )}
      {problem && (
        <p role="alert">
          {problem} <a href={'mailto:' + merchant.contact + '?subject=Herroeping%20MAUYI'}>Mail Clamz</a>
        </p>
      )}
      {receipt && (
        <div className="withdraw-done" role="status">
          <p>
            Bewaar deze bevestiging. De datum en het tijdstip hieronder gelden als het moment waarop Clamz je
            melding heeft ontvangen.
          </p>
          <pre>{receipt.text}</pre>
          {local && (
            <a href={local} className="action" download={'MAUYI-herroeping-' + receipt.reference + '.txt'}>
              Bewaar ontvangstbevestiging
            </a>
          )}
          <p>
            Controleer je e-mail. Bij een afwijkend bestelnummer of adres controleert Clamz de melding ook
            handmatig. Je hoeft je melding niet opnieuw in te dienen.
          </p>
        </div>
      )}
    </section>
  )
}
