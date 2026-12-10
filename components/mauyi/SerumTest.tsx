'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { JELLY_URL, JELLY_PRICE } from '@/lib/jelly'
import { HUB_URL } from '@/lib/seo-pages'
import { Arrow, Check } from './icons'
import { InterestForm } from '@/components/jelly/Forms'

type Option = { v: string, label: string, hint?: string }
const questions: { id: string, q: string, options: Option[] }[] = [
  { id: 'feel', q: 'Hoe voelt je huid aan het eind van de dag?', options: [
    { v: 'tight', label: 'Strak of trekkerig', hint: 'Vooral na het douchen of in de winter' },
    { v: 'mixed', label: 'Glimmend op mijn T-zone, strak op mijn wangen' },
    { v: 'oily', label: 'Overal glimmend' },
    { v: 'fine', label: 'Eigenlijk prima' },
  ] },
  { id: 'scent', q: 'Hoe reageert je huid op producten met geur?', options: [
    { v: 'ok', label: 'Geen probleem', hint: 'Ik gebruik ook geurende crèmes' },
    { v: 'sensitive', label: 'Soms rood of prikkend' },
    { v: 'avoid', label: 'Ik vermijd geur bewust' },
  ] },
  { id: 'now', q: 'Wat gebruik je nu?', options: [
    { v: 'basic', label: 'Alleen een reiniger, of niks' },
    { v: 'cream', label: 'Reiniger en crème' },
    { v: 'actives', label: 'Ook retinol, vitamine C of niacinamide' },
  ] },
  { id: 'texture', q: 'Welke textuur vind je fijn?', options: [
    { v: 'light', label: 'Licht en fris', hint: 'Mag snel intrekken' },
    { v: 'rich', label: 'Rijk en voedend' },
    { v: 'any', label: 'Maakt me niet uit' },
  ] },
]

type Result = { key: string, title: string, accent: string, body: string, tips: string[], fits: boolean, link?: [string, string] }
function decide(a: Record<string, string>): Result {
  if (a.scent !== 'ok') return {
    key: 'parfumvrij', fits: false, title: 'Eerlijk gezegd:', accent: 'kies parfumvrij.',
    body: 'Het Jelly Serum bevat parfum, patchoeli-olie en alcohol. Met een huid die op geur reageert, of als je geur liever vermijdt, ben je beter af met een parfumvrij hyaluronzuurserum.',
    tips: ['Zoek op het etiket naar “Parfum” of “Fragrance”', 'Test een nieuw product eerst op een klein plekje bij je kaak', 'Gebruik altijd een crème over je serum'],
    link: [HUB_URL, 'Bekijk parfumvrije hyaluronzuur-serums'],
  }
  if (a.feel === 'tight' && a.texture === 'rich') return {
    key: 'droog', fits: true, title: 'De jelly, met', accent: 'een rijke crème erover.',
    body: 'Je huid mist vocht én waarschijnlijk wat vet. Het Jelly Serum levert de vochtlaag, een voedende crème houdt die vast.',
    tips: ['Breng de gel aan op een licht vochtige huid', 'Kies een crème met ceramiden of squalaan', 'Ochtend en avond'],
    link: [HUB_URL + '/droge-huid', 'Lees: hyaluronzuur bij een droge huid'],
  }
  if (a.now === 'actives') return {
    key: 'laag', fits: true, title: 'De jelly als', accent: 'rustige tussenlaag.',
    body: 'Je gebruikt al actieve stoffen. Een lichte vochtlaag maakt je routine vaak comfortabeler, zeker tijdens het opbouwen van retinol.',
    tips: ['Eerst je actieve serum, dan de jelly, dan je crème', 'Prikt retinol? Gebruik de jelly dan alleen ’s ochtends', 'In de ochtend altijd SPF'],
    link: [HUB_URL + '/met-retinol', 'Lees: hyaluronzuur en retinol combineren'],
  }
  if (a.feel === 'oily') return {
    key: 'licht', fits: true, title: 'Een lichte gel', accent: 'past bij jou.',
    body: 'Een glimmende huid kan toch vocht tekortkomen. Een gel geeft vocht zonder vet. Combineer met een lichte, niet-vette crème.',
    tips: ['Een dunne laag is genoeg', 'Kies een gel-crème in plaats van een rijke crème', 'Druk aan in plaats van in te wrijven'],
  }
  return {
    key: 'match', fits: true, title: 'Het Jelly Serum', accent: 'past in je routine.',
    body: 'Je verdraagt geur goed en zoekt een lichte vochtstap. Na je reiniger, vóór je crème. Meer hoeft niet.',
    tips: ['Ochtend en avond, op een schone huid', 'Daarna je vertrouwde crème', 'In de ochtend afsluiten met SPF'],
    link: [HUB_URL + '/ochtend-of-avond', 'Lees: ochtend of avond?'],
  }
}

export default function SerumTest({ sales }: { sales: boolean }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const heading = useRef<HTMLHeadingElement>(null)
  const done = step >= questions.length
  const result = done ? decide(answers) : null
  useEffect(() => { if (step > 0) heading.current?.focus() }, [step])

  function pick(id: string, v: string) {
    setAnswers(a => ({ ...a, [id]: v }))
    setStep(s => s + 1)
  }
  const progress = Math.min(step, questions.length) / questions.length * 100

  return <div className="qz-card">
    <div className="qz-progress" role="progressbar" aria-label="Voortgang" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: progress + '%' }}/></div>
    {!done && <div className="qz-step" key={step}>
      <p className="mx-kicker">Serumtest · vraag {step + 1} van {questions.length}</p>
      {step === 0
        ? <h1 ref={heading} tabIndex={-1}>{questions[0].q}</h1>
        : <h2 ref={heading} tabIndex={-1}>{questions[step].q}</h2>}
      <div className="qz-options">{questions[step].options.map(o => <button key={o.v} type="button" onClick={() => pick(questions[step].id, o.v)}>
        <span>{o.label}{o.hint && <small>{o.hint}</small>}</span><Arrow/></button>)}</div>
      {step > 0 && <button type="button" className="qz-back" onClick={() => setStep(s => s - 1)}>Vorige vraag</button>}
    </div>}
    {result && <div className="qz-step qz-result" aria-live="polite">
      <p className="mx-kicker">Jouw uitslag</p>
      <h2 ref={heading} tabIndex={-1}>{result.title} <em>{result.accent}</em></h2>
      <p>{result.body}</p>
      <ul>{result.tips.map(t => <li key={t}><Check/>{t}</li>)}</ul>
      {result.fits && !sales && <div className="mx-signup mx-signup-light"><InterestForm source={'serumtest-' + result.key} id="qz-email" intro="Het Jelly Serum is binnenkort te bestellen. Wil je één bericht als het zover is?"/></div>}
      <div className="qz-actions">
        {result.fits && sales
          ? <Link className="mx-btn mx-btn-dark" href={`${JELLY_URL}?via=serumtest-${result.key}#verkrijgbaar`}><span>{sales ? `Bestel het Jelly Serum · €${JELLY_PRICE}` : 'Meld je aan voor de lancering'}</span><Arrow/></Link>
          : !result.fits && result.link && <Link className="mx-btn mx-btn-dark" href={result.link[0] + '?via=serumtest'}><span>{result.link[1]}</span><Arrow/></Link>}
        {result.fits && result.link && <Link className="mx-link" href={result.link[0]}>{result.link[1]}</Link>}
      </div>
      <button type="button" className="qz-back" onClick={() => { setAnswers({}); setStep(0) }}>Test opnieuw doen</button>
    </div>}
  </div>
}
