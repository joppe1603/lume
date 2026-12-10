'use client'
import { useEffect, useState, FormEvent } from 'react'
import Link from 'next/link'
import { entryVia, gaEvent } from '@/lib/analytics'

async function request(action: string, values: object) {
  const res = await fetch('/api/jelly/'+action, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(values)})
  const data = await res.json()
  if (!res.ok || !data.ok) throw new Error(data.message || data.error || 'Probeer het later opnieuw.')
  return data
}

export function InterestForm({ source, intro = 'Je kunt het serum binnenkort bestellen. We sturen je één e-mail zodra het verkrijgbaar is.', id = 'j-email' }: { source?: string, intro?: string, id?: string } = {}) {
  const [busy, setBusy] = useState(false)
  const [error,setError] = useState('')
  const [done,setDone] = useState(false)
  const [cancel,setCancel] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    const data = new FormData(e.currentTarget)
    setBusy(true); setError('')
    try {
      // The landing ?via= tag (ads, journal, comparisons) wins; otherwise the form's own placement.
      const placement = source || new URLSearchParams(location.search).get('via') || 'product'
      const via = entryVia()
      const result = await request('interest', {email:data.get('email'),consent:data.get('consent') === 'on',source:via || placement})
      gaEvent('generate_lead', { method: 'launch_list', form_placement: placement, via: via || placement, page_path: location.pathname })
      let original: string | null = null
      try { if (sessionStorage.getItem('jelly-email') === data.get('email')) original = sessionStorage.getItem('jelly-token') } catch {}
      const token = original || result.token
      setCancel('/jelly/afmelden#'+token); setDone(true)
      try { sessionStorage.setItem('jelly-email', String(data.get('email')));sessionStorage.setItem('jelly-token',token) } catch {}
    } catch (e) {setError(e instanceof Error ? e.message : 'Aanmelden is niet gelukt.')} finally {setBusy(false)}
  }
  if (done) return <div className="j-confirm" role="status"><strong>Bedankt voor je interesse.</strong><p>We bewaren je aanvraag voor het lanceringsbericht. Bewaar je <a href={cancel}>afmeldlink</a> of mail hallo@mauyi.nl om je af te melden.</p></div>
  return <form className="j-form" onSubmit={submit}><p>{intro}</p>
    <label htmlFor={id}>E-mailadres</label><div className="j-inputRow"><input id={id} name="email" type="email" autoComplete="email" placeholder="jij@voorbeeld.nl" required maxLength={254}/><button className="j-button" disabled={busy}>{busy?'Even geduld…':'Mail me bij de lancering'}</button></div>
    <label className="j-check"><input name="consent" type="checkbox" required/> <span>Ik ontvang graag het lanceringsbericht. <Link href="/privacy">Privacybeleid</Link></span></label>
    {error && <p role="alert">{error}</p>}</form>
}

export function Unsubscribe() {
  const [message,setMessage] = useState('');const [busy,setBusy] = useState(false)
  async function remove() {
    setBusy(true)
    try {await request('unsubscribe',{token:location.hash.slice(1)});setMessage('De afmeldlink is verwerkt. Voor hulp kun je mailen naar hallo@mauyi.nl.')}
    catch(e){setMessage(e instanceof Error?e.message:'Afmelden is niet gelukt.')} finally{setBusy(false)}
  }
  return <><button className="j-button" disabled={busy} onClick={remove}>Meld me af</button><p role="status">{message}</p></>
}

export function EntrySource() {
  const [source,setSource] = useState('product')
  useEffect(()=>setSource(new URLSearchParams(location.search).get('via') || 'product'),[])
  return <input type="hidden" name="via" value={source}/>
}
