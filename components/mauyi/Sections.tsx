import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { JELLY_URL, JELLY_PRICE, JELLY_HALF, JELLY_PRICE_PER_ML, jellyFaq } from '@/lib/jelly'
import { Arrow, Check, Drop, Label, Leaf, Plus, Shield, Spark, Split, Truck } from './icons'
import { InterestForm } from '@/components/jelly/Forms'

const d = (ms: number) => ({ '--d': ms + 'ms' }) as CSSProperties

/** The one primary action, labelled for the current sales state. */
export function ShopButton({ sales, via, tone = 'dark', children }: { sales: boolean, via: string, tone?: 'dark' | 'light', children?: ReactNode }) {
  return <Link className={'mx-btn mx-btn-' + tone} href={`${JELLY_URL}?via=${via}#verkrijgbaar`}>
    <span>{children ?? (sales ? `Bestel het Jelly Serum · €${JELLY_PRICE}` : 'Meld je aan voor de lancering')}</span><Arrow/>
  </Link>
}

export function TrustRow({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return <ul className={'mx-trust mx-trust-' + tone} aria-label="Zekerheden bij je bestelling">
    <li><Truck/>Bezorging in NL inbegrepen</li>
    <li><Split/>€{JELLY_HALF} nu, €{JELLY_HALF} na levering</li>
    <li><Shield/>14 dagen bedenktijd</li>
  </ul>
}

const tickerItems = ['Twee vormen hyaluronzuur', 'Glycerine en Sodium PCA', 'Prebiotisch fermentlysaat', 'Lichte, waterige gel', 'Gemaakt in de EU', '30 ml glazen pipetflacon']
export function Ticker() {
  const row = tickerItems.map(t => <span key={t}>{t}<Spark/></span>)
  return <div className="mx-ticker" aria-label={tickerItems.join(', ')} role="note">
    <div className="mx-ticker-track" aria-hidden>{row}{row}</div>
  </div>
}

export function Spotlight({ sales }: { sales: boolean }) {
  return <section className="mx-spot" aria-labelledby="spot-title">
    <div className="mx-spot-media" data-reveal>
      <Image src="/jelly/product.webp" alt="De MAUYI Jelly Serum pipetflacon op een zonnige achtergrond" fill sizes="(max-width: 860px) 100vw, 50vw"/>
      <span className="mx-chip mx-chip-a"><Drop size={14}/>Hyaluronzuur</span>
      <span className="mx-chip mx-chip-b"><Leaf size={14}/>Fermentlysaat</span>
      <span className="mx-chip mx-chip-c"><Spark/>30 ml</span>
    </div>
    <div className="mx-spot-copy">
      <p className="mx-kicker" data-reveal>Het Jelly Serum</p>
      <h2 id="spot-title" data-reveal style={d(80)}>Eén flacon.<br/><em>Eén heldere stap.</em></h2>
      <p className="mx-lead" data-reveal style={d(140)}>Een waterige gel voor tussen je reiniger en je crème. Een dunne laag is genoeg, ’s ochtends en ’s avonds.</p>
      <ul className="mx-checks" data-reveal style={d(200)}>
        <li><Check/>Twee vormen hyaluronzuur, glycerine en Sodium PCA</li>
        <li><Check/>Lichte textuur die onder je vertrouwde crème past</li>
        <li><Check/>Volledige ingrediëntenlijst, gewoon op de pagina</li>
      </ul>
      <div className="mx-price" data-reveal style={d(260)}>
        <strong>€{JELLY_PRICE}</strong>
        <span>30 ml · €{JELLY_PRICE_PER_ML} per ml<br/>inclusief btw en bezorging</span>
      </div>
      <div data-reveal style={d(320)}><ShopButton sales={sales} via="home-spotlight"/></div>
    </div>
  </section>
}

const formula = [
  { n: '01', t: 'Hyaluronzuur', inci: 'Sodium Hyaluronate · Hydrolyzed Hyaluronic Acid', p: 'Twee vormen die de huid helpen vocht vast te houden.' },
  { n: '02', t: 'Glycerine & Sodium PCA', inci: 'Glycerin · Sodium PCA', p: 'Twee vochtbinders die hoog op het etiket staan. Ze doen een groot deel van het werk.' },
  { n: '03', t: 'Fermentlysaat', inci: 'Lactobacillus Ferment Lysate', p: 'Het prebiotische ingrediënt. Op het doosje staat het als Lactobacillus Ferment Lysate.' },
]
export function Formula() {
  return <section id="de-formule" className="mx-formula" aria-labelledby="formula-title">
    <header className="mx-section-head">
      <p className="mx-kicker" data-reveal>De formule</p>
      <h2 id="formula-title" data-reveal style={d(60)}>Wat maakt de gel <em>een jelly?</em></h2>
      <p data-reveal style={d(120)}>Algin en cellulosegom geven het serum zijn geltextuur. Daarin zitten drie ingrediënten die je zelf op het etiket terugvindt.</p>
    </header>
    <div className="mx-formula-grid">
      <figure className="mx-formula-photo" data-reveal>
        <Image src="/jelly/textuur.webp" alt="Pipet boven heldere gel, illustratief textuurbeeld" fill sizes="(max-width: 860px) 100vw, 40vw"/>
      </figure>
      <ol className="mx-formula-list">
        {formula.map((f, i) => <li key={f.n} data-reveal style={d(i * 110)}>
          <span className="mx-num">{f.n}</span>
          <div><h3>{f.t}</h3><p className="mx-inci">{f.inci}</p><p>{f.p}</p></div>
        </li>)}
        <li className="mx-formula-more" data-reveal style={d(360)}><Label/><p>Op het etiket staan ook alcohol, parfum en patchoeli-olie. <Link href="/ingredients">Bekijk de volledige ingrediëntenlijst</Link></p></li>
      </ol>
    </div>
  </section>
}

const steps = [
  { t: 'Reinig', p: 'Begin met je gebruikelijke reiniger op een schone, licht vochtige huid.' },
  { t: 'Verdeel de jelly', p: 'Breng met schone vingertoppen een dunne laag aan en druk zacht aan.' },
  { t: 'Sluit af', p: 'Daarna je crème. In de ochtend eindig je met zonbescherming.' },
]
export function Ritual({ sales }: { sales: boolean }) {
  return <section id="de-routine" className="mx-ritual" aria-labelledby="ritual-title">
    <figure className="mx-ritual-photo"><Image src="/jelly/ritueel.webp" alt="Een vrouw brengt verzorging met haar vingertoppen aan op haar wang" fill sizes="(max-width: 860px) 100vw, 48vw"/></figure>
    <div className="mx-ritual-copy">
      <p className="mx-kicker" data-reveal>De dagelijkse routine</p>
      <h2 id="ritual-title" data-reveal style={d(60)}>Na je reiniger.<br/><em>Vóór je crème.</em></h2>
      <ol className="mx-steps">
        {steps.map((s, i) => <li key={s.t} data-reveal style={d(120 + i * 110)}><span>{i + 1}</span><div><h3>{s.t}</h3><p>{s.p}</p></div></li>)}
      </ol>
      <div className="mx-row" data-reveal style={d(480)}>
        <ShopButton sales={sales} via="home-routine"/>
        <Link href="/routine" className="mx-link">Ochtend- en avondroutine</Link>
      </div>
    </div>
  </section>
}

export function SplitPay({ sales, via }: { sales: boolean, via: string }) {
  return <section className="mx-split" aria-labelledby="split-title">
    <div className="mx-split-head">
      <p className="mx-kicker" data-reveal>Zo werkt bestellen</p>
      <h2 id="split-title" data-reveal style={d(60)}>Betaal de helft pas<br/><em>als het binnen is.</em></h2>
      <p data-reveal style={d(120)}>Geen achteraf-betaaldienst ertussen. De tweede helft betaal je rechtstreeks aan MAUYI, nadat je flacon is bezorgd.</p>
    </div>
    <ol className="mx-timeline" data-reveal>
      <li><span className="mx-dot"/><strong>€{JELLY_HALF} bij bestelling</strong><p>Veilig met iDEAL. Je bestelling gaat naar onze producent.</p></li>
      <li><span className="mx-dot"/><strong>Bezorgd in ±6 werkdagen</strong><p>Je ontvangt de verzendgegevens per e-mail.</p></li>
      <li><span className="mx-dot"/><strong>€{JELLY_HALF} na levering</strong><p>Pas als het pakket binnen is, krijg je de betaallink.</p></li>
    </ol>
    <div className="mx-split-cta" data-reveal>
      <ShopButton sales={sales} via={via} tone="light"/>
      <p>Liever ineens? Kies €{JELLY_PRICE} in één betaling.</p>
    </div>
  </section>
}

export function Faq({ id = 'vragen', title = 'Vragen die je misschien hebt' }: { id?: string, title?: string }) {
  const schema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: jellyFaq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return <section id={id} className="mx-faq" aria-labelledby={id + '-title'}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <div className="mx-faq-head">
      <p className="mx-kicker" data-reveal>Klantenservice</p>
      <h2 id={id + '-title'} data-reveal style={d(60)}>{title}</h2>
      <p data-reveal style={d(120)}>Staat je vraag er niet bij? Mail <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>, we antwoorden persoonlijk.</p>
      <Link className="mx-link" href="/faq" data-reveal style={d(160)}>Alle veelgestelde vragen</Link>
    </div>
    <div className="mx-faq-list">
      {jellyFaq.map((f, i) => <details key={f.q} data-reveal style={d(i * 60)} open={i === 0}>
        <summary><span>{f.q}</span><Plus/></summary>
        <p>{f.a}</p>
      </details>)}
    </div>
  </section>
}

export function FinalCta({ sales, via }: { sales: boolean, via: string }) {
  return <section className="mx-final" aria-labelledby="final-title" data-hide-sticky>
    <div className="mx-final-media"><Image src="/jelly/campagne.webp" alt="" fill sizes="100vw"/></div>
    <div className="mx-final-copy">
      <p className="mx-kicker" data-reveal>MAUYI Jelly Serum</p>
      <h2 id="final-title" data-reveal style={d(60)}>Jouw routine,<br/><em>een druppel lichter.</em></h2>
      <div data-reveal style={d(140)}>{sales
        ? <ShopButton sales={sales} via={via} tone="light"/>
        : <div className="mx-signup"><InterestForm source={via} id={via + '-email'} intro="Het Jelly Serum is binnenkort te bestellen. Laat je e-mailadres achter: je krijgt één bericht op de dag dat het kan."/></div>}</div>
      <div data-reveal style={d(200)}><TrustRow tone="light"/></div>
    </div>
  </section>
}

const promises = [
  ['Een formule die je kunt lezen', 'Volledige INCI op de pagina, ook alcohol en parfum'],
  ['Gemaakt in de EU', 'Geproduceerd in Letland, in een glazen pipetflacon'],
  ['De helft na levering', `€${JELLY_HALF} bij bestelling, €${JELLY_HALF} als het binnen is`],
  ['14 dagen bedenktijd', 'Niet wat je zocht? Meld het per mail'],
]
export function PromiseStrip() {
  return <section className="mx-promise" aria-label="Wat je van MAUYI kunt verwachten">
    <ul>{promises.map(([t, p], i) => <li key={t} data-reveal style={d(i * 70)}><strong>{t}</strong><span>{p}</span></li>)}</ul>
  </section>
}

export function QuizBand({ via = 'home-quiz' }: { via?: string }) {
  return <section className="mx-quiz" aria-labelledby="quiz-title">
    <div className="mx-quiz-inner">
      <div>
        <p className="mx-kicker" data-reveal>De serumtest</p>
        <h2 id="quiz-title" data-reveal style={d(60)}>Past een gel bij<br/><em>jouw huid?</em></h2>
        <p data-reveal style={d(120)}>Vier vragen over je huid, je routine en geur. Je krijgt een eerlijk advies, ook als het Jelly Serum niet bij je past.</p>
        <div data-reveal style={d(180)}><Link className="mx-btn mx-btn-light" href={`/serumtest?via=${via}`}><span>Start de test · 30 seconden</span><Arrow/></Link></div>
      </div>
      <ol data-reveal style={d(160)}>
        <li>Hoe voelt je huid na het reinigen?</li>
        <li>Wat gebruik je nu na je reiniger?</li>
        <li>Hoe sta je tegenover geurstoffen?</li>
        <li>Welke textuur vind je prettig?</li>
      </ol>
    </div>
  </section>
}
