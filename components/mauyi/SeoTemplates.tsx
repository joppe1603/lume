import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { JELLY_URL, JELLY_PRICE, JELLY_PRICE_PER_ML } from '@/lib/jelly'
import { SITE_URL } from '@/lib/site-metadata'
import { HUB_URL, competitors, guides, type Competitor, type SeoFaq, type SeoGuide } from '@/lib/seo-pages'
import { ShopButton, TrustRow } from './Sections'
import { Check, Plus } from './icons'
import StickyBuy from './StickyBuy'
import './seo.css'

const cap = (t: string) => t[0].toUpperCase() + t.slice(1)
const json = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })

function Schema({ crumbs, faq, headline, description, url }: { crumbs: [string, string][], faq: SeoFaq[], headline: string, description: string, url: string }) {
  const graph = [
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })) },
    { '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@type': 'Article', headline, description, url: SITE_URL + url, inLanguage: 'nl-NL', dateModified: '2026-12-10', author: { '@type': 'Organization', name: 'MAUYI' }, publisher: { '@type': 'Organization', name: 'MAUYI', logo: { '@type': 'ImageObject', url: SITE_URL + '/logo.png' } } },
  ]
  return <script type="application/ld+json" dangerouslySetInnerHTML={json({ '@context': 'https://schema.org', '@graph': graph })}/>
}

function Crumbs({ items }: { items: [string, string][] }) {
  return <nav className="sx-crumbs" aria-label="Kruimelpad"><ol>{items.map(([label, href], i) => <li key={href}>{i < items.length - 1 ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</li>)}</ol></nav>
}

function Shell({ children }: { children: ReactNode }) {
  return <><Navbar/><main className="sx">{children}</main><Footer/></>
}

function ProductCard({ sales, via }: { sales: boolean, via: string }) {
  return <aside className="sx-product" aria-label="Het MAUYI Jelly Serum">
    <div className="sx-product-img"><Image src="/jelly/flacon-en-doos.webp" alt="MAUYI Jelly Serum, pipetflacon met doosje" fill sizes="160px"/></div>
    <div>
      <p className="mx-kicker">Van MAUYI</p>
      <h2>Jelly Serum</h2>
      <p>Lichte gel met twee vormen hyaluronzuur, glycerine, Sodium PCA en fermentlysaat. Bevat parfum.</p>
      <p className="sx-product-price"><strong>€{JELLY_PRICE}</strong> · 30 ml · €{JELLY_PRICE_PER_ML}/ml · bezorging inbegrepen</p>
      <ShopButton sales={sales} via={via}/>
      <Link className="mx-link" href={'/serumtest?via=' + via}>Twijfel je? Doe de serumtest</Link>
    </div>
  </aside>
}

function Fit({ yes, no }: { yes: string[], no: string[] }) {
  return <section className="sx-fit" aria-label="Past het Jelly Serum bij jou?">
    <div><h2>Het Jelly Serum past bij je</h2><ul>{yes.map(t => <li key={t}><Check/>{t}</li>)}</ul></div>
    <div><h2>Kies liever iets anders</h2><ul>{no.map(t => <li key={t}><Plus/>{t}</li>)}</ul></div>
  </section>
}

function FaqList({ faq }: { faq: SeoFaq[] }) {
  return <section className="sx-faq"><h2>Veelgestelde vragen</h2>{faq.map(f => <details key={f.q}><summary>{f.q}<Plus/></summary><p>{f.a}</p></details>)}</section>
}

function Related({ current }: { current?: string }) {
  return <nav className="sx-related" aria-label="Meer over hyaluronzuur">
    <h2>Lees ook</h2>
    <ul>
      {guides.filter(g => g.slug !== current).slice(0, 4).map(g => <li key={g.slug}><Link href={`${HUB_URL}/${g.slug}`}>{g.title} {g.accent}</Link></li>)}
      <li><Link href={HUB_URL}>Alle hyaluronzuur-serums vergeleken</Link></li>
    </ul>
  </nav>
}

export function GuidePage({ guide, sales }: { guide: SeoGuide, sales: boolean }) {
  const url = `${HUB_URL}/${guide.slug}`
  const crumbs: [string, string][] = [['Home', '/'], ['Hyaluronzuur serum', HUB_URL], [guide.title + ' ' + guide.accent, url]]
  const via = 'gids-' + guide.slug
  return <Shell>
    <Schema crumbs={crumbs} faq={guide.faq} headline={guide.metaTitle} description={guide.description} url={url}/>
    <header className="sx-head">
      <div><Crumbs items={crumbs}/><h1>{guide.title} <em>{guide.accent}</em></h1>
        <div className="sx-answer"><strong>Kort antwoord</strong><p>{guide.answer}</p></div></div>
      <figure><Image src={guide.image} alt="" fill priority sizes="(max-width: 860px) 100vw, 42vw"/></figure>
    </header>
    <div className="sx-body">
      <article>{guide.sections.map(s => <section key={s.h}><h2>{s.h}</h2>{s.p.map(p => <p key={p.slice(0, 24)}>{p}</p>)}</section>)}
        <Fit {...guide.fit}/>
        <FaqList faq={guide.faq}/>
      </article>
      <div className="sx-side"><ProductCard sales={sales} via={via}/></div>
    </div>
    <Related current={guide.slug}/>
    <StickyBuy sales={sales} via={via}/>
  </Shell>
}

export function CompetitorPage({ c, sales }: { c: Competitor, sales: boolean }) {
  const url = `/alternatives/${c.slug}`
  const crumbs: [string, string][] = [['Home', '/'], ['Serums vergelijken', '/alternatives'], [`${c.brand} alternatief`, url]]
  const faq: SeoFaq[] = [
    { q: `Wat is een alternatief voor ${c.brand} ${c.product}?`, a: `Zoek je ook een hydraterende stap met hyaluronzuur maar een andere textuur, dan is het MAUYI Jelly Serum een optie: een lichte gel met hyaluronzuur, glycerine en Sodium PCA. Let op: het Jelly Serum bevat parfum. ${c.brand} ${c.product}: ${c.fragrance.toLowerCase()}.` },
    { q: `Is ${c.brand} of MAUYI beter?`, a: `Dat hangt af van wat je zoekt. Kies ${c.brand} als ${c.pickThem[0]}. Kies het Jelly Serum als ${c.pickUs[0]}.` },
    { q: 'Kan ik ze samen gebruiken?', a: 'Dat kan, maar twee hydraterende serums na elkaar voegen weinig toe. Kies er één en gebruik daarna een crème.' },
  ]
  return <Shell>
    <Schema crumbs={crumbs} faq={faq} headline={`${c.brand} ${c.product} alternatief`} description={c.type} url={url}/>
    <header className="sx-head sx-head-compare">
      <div><Crumbs items={crumbs}/><h1>{c.brand} {c.product} <em>of het Jelly Serum?</em></h1>
        <div className="sx-answer"><strong>Kort antwoord</strong><p>Allebei zijn het hydraterende stappen met hyaluronzuur. {c.brand} kies je als {c.pickThem[0]}. Het Jelly Serum kies je als {c.pickUs[0]}.</p></div></div>
    </header>
    <div className="sx-body">
      <article>
        <section><h2>Naast elkaar</h2>
          <div className="sx-table" role="region" aria-label="Vergelijking" tabIndex={0}><table>
            <thead><tr><th scope="col"></th><th scope="col">{c.brand}</th><th scope="col">MAUYI Jelly Serum</th></tr></thead>
            <tbody>
              <tr><th scope="row">Product</th><td>{c.product}</td><td>Jelly Serum, 30 ml</td></tr>
              <tr><th scope="row">Type</th><td>{c.type}</td><td>Lichte gel met twee vormen hyaluronzuur, glycerine, Sodium PCA en fermentlysaat.</td></tr>
              <tr><th scope="row">Parfum</th><td>{c.fragrance}</td><td>Bevat parfum en patchoeli-olie</td></tr>
              <tr><th scope="row">Prijs</th><td>Wisselt per winkel. Reken per ml.</td><td>€{JELLY_PRICE} incl. bezorging (€{JELLY_PRICE_PER_ML}/ml)</td></tr>
            </tbody>
          </table></div>
          <p className="sx-note">{c.note} Formules veranderen; controleer altijd het actuele etiket.</p>
        </section>
        <section><h2>Waar {c.brand} sterk in is</h2><ul className="sx-list">{c.strengths.map(s => <li key={s}><Check/>{s}</li>)}</ul></section>
        <div className="sx-fit">
          <div><h2>Kies {c.brand} als…</h2><ul>{c.pickThem.map(t => <li key={t}><Check/>{cap(t)}</li>)}</ul></div>
          <div><h2>Kies het Jelly Serum als…</h2><ul>{c.pickUs.map(t => <li key={t}><Check/>{cap(t)}</li>)}</ul></div>
        </div>
        <FaqList faq={faq}/>
      </article>
      <div className="sx-side"><ProductCard sales={sales} via={'vs-' + c.slug}/></div>
    </div>
    <nav className="sx-related" aria-label="Andere vergelijkingen"><h2>Andere vergelijkingen</h2><ul>
      {competitors.filter(x => x.slug !== c.slug).map(x => <li key={x.slug}><Link href={`/alternatives/${x.slug}`}>{x.brand} alternatief</Link></li>)}
    </ul></nav>
    <StickyBuy sales={sales} via={'vs-' + c.slug}/>
  </Shell>
}

export const hubFaq: SeoFaq[] = [
  { q: 'Wat doet een hyaluronzuur serum?', a: 'Hyaluronzuur bindt water. Een serum ermee helpt je huid vocht vast te houden, waardoor die soepeler en minder trekkerig aanvoelt. Gebruik het altijd onder een crème.' },
  { q: 'Wat is het beste hyaluronzuur serum?', a: 'Dat hangt af van je voorkeur. Vermijd je geur, kies dan een parfumvrij serum. Wil je een stevigere gel, kijk dan naar de textuur. Vergelijk prijzen per ml, inclusief verzendkosten.' },
  { q: 'Wanneer gebruik je hyaluronzuur?', a: 'Ochtend en avond, na het reinigen en vóór je crème. In de ochtend sluit je af met SPF.' },
  { q: 'Is meer procent hyaluronzuur beter?', a: 'Niet per se. Hyaluronzuur werkt al in lage concentraties. Belangrijker zijn de andere vochtbinders, de textuur en of je er een crème overheen gebruikt.' },
]

export function HubPage({ sales }: { sales: boolean }) {
  const crumbs: [string, string][] = [['Home', '/'], ['Hyaluronzuur serum', HUB_URL]]
  return <Shell>
    <Schema crumbs={crumbs} faq={hubFaq} headline="Hyaluronzuur serum kiezen" description="Hoe je een hyaluronzuur serum kiest en hoe populaire serums zich verhouden." url={HUB_URL}/>
    <header className="sx-head">
      <div><Crumbs items={crumbs}/><h1>Hyaluronzuur serum: <em>zo kies je er een</em></h1>
        <div className="sx-answer"><strong>Kort antwoord</strong><p>Let op drie dingen: welke vochtbinders er naast hyaluronzuur in zitten, of er parfum in zit, en wat je per ml betaalt. Gebruik het serum op een licht vochtige huid en altijd onder een crème.</p></div></div>
      <figure><Image src="/jelly/textuur.webp" alt="Pipet boven heldere gel" fill priority sizes="(max-width: 860px) 100vw, 42vw"/></figure>
    </header>
    <div className="sx-body">
      <article>
        <section><h2>Waar je op let</h2>
          <p><strong>Meer dan alleen hyaluronzuur.</strong> Glycerine en Sodium PCA zijn ook vochtbinders. Ze staan vaak hoger op het etiket dan het hyaluronzuur zelf en doen een groot deel van het werk.</p>
          <p><strong>Geur.</strong> Sommige serums zijn parfumvrij, andere niet. Een gevoelige huid reageert vaker op parfum en alcohol. Staat er Parfum/Fragrance op het etiket, dan zit er geur in.</p>
          <p><strong>Textuur.</strong> Een waterig serum trekt direct in. Een gel voelt steviger en frisser. Een gel-crème is eigenlijk een dagcrème.</p>
          <p><strong>Prijs per ml.</strong> Deel de totaalprijs, inclusief bezorging, door het aantal ml. Pas dan kun je eerlijk vergelijken.</p>
        </section>
        <section><h2>Populaire hyaluronzuur-producten vergeleken</h2>
          <div className="sx-table" role="region" aria-label="Vergelijking van hyaluronzuur-producten" tabIndex={0}><table>
            <thead><tr><th scope="col">Product</th><th scope="col">Type</th><th scope="col">Parfum</th><th scope="col"></th></tr></thead>
            <tbody>
              <tr className="sx-us"><th scope="row">MAUYI Jelly Serum</th><td>Lichte gel met hyaluronzuur, glycerine, Sodium PCA</td><td>Ja</td><td><Link href={JELLY_URL + '?via=hub-tabel'}>Bekijk</Link></td></tr>
              {competitors.map(c => <tr key={c.slug}><th scope="row">{c.brand} {c.product}</th><td>{c.type}</td><td>{c.fragrance}</td><td><Link href={`/alternatives/${c.slug}`}>Vergelijk</Link></td></tr>)}
            </tbody>
          </table></div>
          <p className="sx-note">Gebaseerd op merkinformatie en openbare ingrediëntenlijsten, december 2026. Formules veranderen; controleer het etiket.</p>
        </section>
        <section><h2>Gebruik en combinaties</h2>
          <ul className="sx-cards">{guides.map(g => <li key={g.slug}><Link href={`${HUB_URL}/${g.slug}`}><span>{g.title} <em>{g.accent}</em></span><small>{g.answer.split('. ')[0]}.</small></Link></li>)}</ul>
        </section>
        <FaqList faq={hubFaq}/>
      </article>
      <div className="sx-side"><ProductCard sales={sales} via="hub"/><TrustRow/></div>
    </div>
    <StickyBuy sales={sales} via="hub"/>
  </Shell>
}
