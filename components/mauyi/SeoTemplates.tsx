import Image from 'next/image'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import { JELLY_URL, JELLY_PRICE } from '@/lib/jelly'
import { SITE_URL } from '@/lib/site-metadata'
import { HUB_URL, competitors, guides, type Competitor, type SeoFaq, type SeoGuide } from '@/lib/seo-pages'
import { Plus } from './icons'
import { ProductTable, PriceCompare } from './Compare'
import StickyBuy from './StickyBuy'
import './seo.css'

type Trail = [string, string][]
type BuyProps = { sales: boolean; via: string }

function TrailHead({
  crumbs,
  faq,
  headline,
  description,
}: {
  crumbs: Trail
  faq: SeoFaq[]
  headline: string
  description: string
}) {
  const graph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, path], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: SITE_URL + path,
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'Article',
      headline,
      description,
      url: SITE_URL + crumbs[crumbs.length - 1][1],
      inLanguage: 'nl-NL',
      dateModified: '2026-12-15',
      author: { '@type': 'Organization', name: 'MAUYI' },
      publisher: { '@type': 'Organization', name: 'MAUYI' },
    },
  ]
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(
            /</g,
            '\\u003c',
          ),
        }}
      />
      <nav className="ma-breadcrumbs" aria-label="Kruimelpad">
        <ol>
          {crumbs.map(([label, href], i) => (
            <li key={href}>
              {i > 0 && <span aria-hidden="true">/</span>}
              {i < crumbs.length - 1 ? (
                <Link href={href}>{label}</Link>
              ) : (
                <span aria-current="page">{label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}

const guideIntro: Record<string, string> = {
  'gids-ochtend-of-avond': 'Een lichte laag voor je crème. Bekijk de volgorde voor de ochtend en de avond.',
  'gids-onder-make-up': 'Probeer een dun laagje onder je dagcrème en SPF. Je make-up komt als laatste.',
  'gids-serum-of-creme':
    'Deze lichte gel gebruik je vóór je crème. Wil je één rijkere laag? Dan past een crème beter.',
  'gids-gel-serum': 'Bekijk hoe de gel aan de pipet blijft hangen en zich over je huid laat verdelen.',
  'gids-vochtarme-huid': 'Glycerine, Sodium PCA en twee vormen van hyaluronzuur helpen vocht vast te houden.',
  'gids-winter': 'Breng de gel aan vóór je vertrouwde wintercrème. Zo houd je de volgorde eenvoudig.',
  'gids-vette-huid': 'Een dun laagje gel voor hydratatie. De formule geeft geen matterend effect.',
}

function ProductCard({ sales, via }: BuyProps) {
  return (
    <aside className="sx-product" data-hide-sticky aria-label="Het MAUYI Jelly Serum">
      <Link href={JELLY_URL + '?via=' + via} aria-label="Bekijk het Jelly Serum">
        <figure>
          <Image src="/jelly/in-de-hand.webp" alt="" fill sizes="(max-width: 760px) 90vw, 29vw" />
        </figure>
      </Link>
      <div>
        <h2>Jelly Serum</h2>
        <p>
          {guideIntro[via] ?? 'Een lichte gel met hyaluronzuur en glycerine, voor onder je crème.'} Bevat
          parfum.
        </p>
        <strong>€{JELLY_PRICE} voor 30 ml</strong>
        <small>Inclusief bezorging in Nederland</small>
        <Link className="action" href={JELLY_URL + '?via=' + via}>
          Bekijk het serum
        </Link>
      </div>
    </aside>
  )
}

function GuideFaq({ items }: { items: SeoFaq[] }) {
  return (
    <section className="sx-faq">
      <h2>Veelgestelde vragen</h2>
      <div className="accordions">
        {items.map((f) => (
          <details key={f.q}>
            <summary>
              {f.q}
              <Plus size={19} />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Topics({ guide }: { guide: SeoGuide }) {
  const current = guides.indexOf(guide)
  return (
    <nav className="sx-related" aria-label="Meer over hyaluronzuur">
      <h2>Verder lezen</h2>
      <ul>
        {[1, 2].map((n) => {
          const g = guides[(current + n) % guides.length]
          return (
            <li key={g.slug}>
              <Link href={HUB_URL + '/' + g.slug}>
                {g.title} {g.accent}
              </Link>
            </li>
          )
        })}
        <li>
          <Link href={HUB_URL}>Alle gidsen en vergelijkingen</Link>
        </li>
      </ul>
    </nav>
  )
}

export function GuidePage({ guide, sales }: { guide: SeoGuide; sales: boolean }) {
  const via = 'gids-' + guide.slug
  const title = guide.title + ' ' + guide.accent
  const crumbs: Trail = [
    ['Home', '/'],
    ['Hyaluronzuur', HUB_URL],
    [title, HUB_URL + '/' + guide.slug],
  ]
  return (
    <Frame>
      <main className="sx">
        <TrailHead crumbs={crumbs} faq={guide.faq} headline={title} description={guide.description} />
        <header className="sx-head" data-sticky-start>
          <div>
            <h1>{title}</h1>
            <p className="lead">{guide.answer}</p>
            <Link className="text-link" href={'/serumtest?via=' + via}>
              Doe de serumtest en bewaar je routinekaart
            </Link>
          </div>
          <figure>
            <Image src={guide.image} alt="" fill sizes="(max-width:760px) 100vw, 40vw" priority />
          </figure>
        </header>
        <div className="sx-body">
          <article>
            {guide.sections.map((section) => (
              <section key={section.h}>
                <h2>{section.h}</h2>
                {section.p.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
            <GuideFaq items={guide.faq} />
            <p className="reference">
              Meer informatie bij <a href={guide.source[1]}>{guide.source[0]}</a>.
            </p>
          </article>
          <ProductCard sales={sales} via={via} />
        </div>
        <Topics guide={guide} />
        <StickyBuy sales={sales} via={via} />
      </main>
    </Frame>
  )
}

export function CompetitorPage({ c, sales }: { c: Competitor; sales: boolean }) {
  const via = 'vs-' + c.slug
  const title = c.brand + ' of MAUYI?'
  const crumbs: Trail = [
    ['Home', '/'],
    ['Serums vergelijken', '/alternatives'],
    [c.brand, '/alternatives/' + c.slug],
  ]
  const faq = [
    { q: 'Waar moet ik op letten bij ' + c.brand + '?', a: c.note },
    {
      q: 'Wat kost een flacon van MAUYI?',
      a: 'Jelly Serum kost €39 voor 30 ml, inclusief btw en standaardbezorging in Nederland. Dat is afgerond €1,30 per ml.',
    },
  ]
  return (
    <Frame>
      <main className="sx">
        <TrailHead crumbs={crumbs} faq={faq} headline={title} description={c.summary} />
        <header className="sx-head sx-compare" data-sticky-start>
          <div>
            <h1>{title}</h1>
            <p className="lead">
              We vergelijken {c.product} van {c.brand} met ons Jelly Serum.
            </p>
            <nav aria-label="In deze vergelijking">
              <a className="text-link" href="#verschil">
                Formule en geur
              </a>
              <a className="text-link" href="#prijs">
                Bereken prijs per ml
              </a>
            </nav>
          </div>
        </header>
        <div className="sx-body">
          <article>
            <section id="verschil">
              <h2>Wat is het verschil?</h2>
              <p>{c.summary}</p>
              <div className="compare-pair">
                <section>
                  <h3>{c.brand}</h3>
                  <strong>{c.product}</strong>
                  <p>{c.type}</p>
                  <p>{c.fragrance}</p>
                  <a className="text-link" href={c.source}>
                    Bron bij {c.brand}
                  </a>
                  {c.inci && (
                    <a className="text-link" href={c.inci}>
                      Etiket bij Douglas
                    </a>
                  )}
                </section>
                <section>
                  <h3>MAUYI</h3>
                  <strong>Jelly Serum</strong>
                  <p>Gel met glycerine, Sodium PCA en twee vormen van hyaluronzuur.</p>
                  <p>Bevat parfum en patchoeli-olie</p>
                  <Link className="text-link" href="/ingredients#inci">
                    Etiket van MAUYI
                  </Link>
                </section>
              </div>
              <p>{c.tip}</p>
            </section>
            <PriceCompare label={c.brand} via={via} />
            <GuideFaq items={faq} />
          </article>
          <ProductCard sales={sales} via={via} />
        </div>
        <nav className="sx-related" aria-label="Andere vergelijkingen">
          <h2>Verder vergelijken</h2>
          <ul>
            <li>
              <Link href={HUB_URL + '#vergelijken'}>Alle acht producten in één tabel</Link>
            </li>
            <li>
              <Link href="/shop/gezicht/serums" prefetch={false}>MAUYI-serums per formule en formaat</Link>
            </li>
            {competitors
              .filter((x) => x.slug !== c.slug)
              .map((x) => (
                <li key={x.slug}>
                  <Link href={'/alternatives/' + x.slug}>{x.brand} of MAUYI?</Link>
                </li>
              ))}
            <li>
              <Link href={'/serumtest?via=' + via}>Doe de serumtest</Link>
            </li>
          </ul>
        </nav>
        <StickyBuy sales={sales} via={via} />
      </main>
    </Frame>
  )
}

const hubFaq = [
  {
    q: 'Waarom staat er ook een gelcrème in de vergelijking?',
    a: 'Een gelcrème en een gelserum kunnen erg op elkaar lijken in de verpakking. Bij gebruik is het verschil belangrijk. Een gelcrème gebruik je als crème, een serum komt er doorgaans onder.',
  },
  {
    q: 'Hoe herken ik hyaluronzuur op het etiket?',
    a: 'Kijk onder meer naar Hyaluronic Acid, Sodium Hyaluronate en Hydrolyzed Hyaluronic Acid. In het Jelly Serum vind je de laatste twee.',
  },
  {
    q: 'Is het Jelly Serum parfumvrij?',
    a: 'Het Jelly Serum bevat parfum en patchoeli-olie. Gebruik het filter in de vergelijking voor de producten die door het merk als parfumvrij worden aangeduid.',
  },
]

export function HubPage({ sales }: { sales: boolean }) {
  const crumbs: Trail = [
    ['Home', '/'],
    ['Hyaluronzuur', HUB_URL],
  ]
  const title = 'Een serum met hyaluronzuur kiezen'
  const intro =
    'Zoek je een lichte gel, een parfumvrije booster of een crème? Vergelijk acht producten op textuur, ingrediënten en geur.'
  const products = [
    {
      slug: 'jelly-serum',
      brand: 'MAUYI',
      product: 'Jelly Serum',
      type: 'Gel met glycerine, Sodium PCA en twee vormen van hyaluronzuur.',
      fragrance: 'Bevat parfum',
    },
    ...competitors.map(({ slug, brand, product, type, fragrance }) => ({
      slug,
      brand,
      product,
      type,
      fragrance,
    })),
  ]
  return (
    <Frame>
      <main className="sx">
        <TrailHead crumbs={crumbs} faq={hubFaq} headline={title} description={intro} />
        <header className="sx-head" data-sticky-start>
          <div>
            <h1>{title}</h1>
            <p className="lead">{intro}</p>
            <div className="action-row">
              <a href="#vergelijken" className="action">
                Vergelijk producten
              </a>
              <a className="text-link" href="#gidsen">
                Lees de gidsen
              </a>
            </div>
          </div>
          <figure>
            <Image
              src="/jelly/druppel.webp"
              alt="Druppel gel boven een vingertop"
              fill
              sizes="(max-width:760px) 100vw, 40vw"
              priority
            />
          </figure>
        </header>
        <div className="sx-table-area">
          <ProductTable products={products} />
        </div>
        <div className="sx-body">
          <article>
            <PriceCompare />
            <section>
              <h2>Verder met je eigen flacon</h2>
              <p>
                Staat er Sodium Hyaluronate op je etiket? In de{' '}
                <Link className="text-link" href="/journal/hyaluronzuur-serum-gids#etiketcheck">etiketcheck</Link>{' '}
                vind je ook de andere namen voor hyaluronzuur.
              </p>
              <div className="action-row">
                <Link className="text-link" href="/alternatives" prefetch={false}>Vergelijk per merk</Link>
                <Link className="text-link" href="/shop/gezicht/serums" prefetch={false}>Bekijk alle MAUYI-serums</Link>
              </div>
            </section>
            <section id="gidsen">
              <h2>Hyaluronzuur in je routine</h2>
              <ul className="guide-index">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={HUB_URL + '/' + g.slug}>
                      {g.title} {g.accent}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <GuideFaq items={hubFaq} />
          </article>
          <ProductCard sales={sales} via="hub" />
        </div>
        <StickyBuy sales={sales} via="hub" />
      </main>
    </Frame>
  )
}
