import pickStyle from './ArticlePick.module.css'
import { comparisonPrices, type PricedChoice } from '@/lib/collectie/vergelijkprijzen'
import Image from 'next/image'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import { SITE_URL } from '@/lib/site-metadata'
import VraagAnker from '@/components/VraagAnker'
import RelatedQuestions from '@/components/RelatedQuestions'
import { HUB_URL, hubFaq, comparisonModified, questionsForBrand, competitors, guides, type Competitor, type SeoFaq, type SeoGuide } from '@/lib/seo-pages'
import { Plus } from './icons'
import { ProductTable, PriceCompare } from './Compare'
import ArticlePick from './ArticlePick'
import './seo.css'

type Trail = [string, string][]

function TrailHead({
  crumbs,
  faq,
  headline,
  description,
  sources,
}: {
  crumbs: Trail
  faq: SeoFaq[]
  headline: string
  description: string
  sources?: string[]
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
        ...(f.id && { url: SITE_URL + crumbs[crumbs.length - 1][1] + '#' + f.id }),
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'Article',
      headline,
      description,
      url: SITE_URL + crumbs[crumbs.length - 1][1],
      inLanguage: 'nl-NL',
      ...(sources?.length && { citation: sources }),
      dateModified: comparisonModified(crumbs[crumbs.length - 1][1]),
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
                <Link prefetch={false} href={href}>{label}</Link>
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

const options = {
  serum: {
    slug: 'hydraterend-serum', kind: 'serum' as const,
    product: 'Hydraterend serum',
    type: 'Vloeibaar serum met onder meer glycerine, betaïne en natriumhyaluronaat.',
    fragrance: 'Controleer etiket',
    routine: 'Neem het op in je routine vóór je crème als je graag een vloeibare textuur gebruikt.',
    category: '/shop/gezicht/serums#vergelijk-hyaluronzuur', label: 'Vergelijk gel en serum',
  },
  gel: {
    slug: 'hyaluron-gel', kind: 'serum' as const,
    product: 'Hyalurongel',
    type: 'Dunne gel met natriumhyaluronaat, aloë vera en witte thee.',
    fragrance: 'Controleer etiket',
    routine: 'Verdeel een dun laagje na je toner en vóór je crème. Laat de gel even intrekken.',
    category: '/shop/gezicht/serums#vergelijk-hyaluronzuur', label: 'Vergelijk gel en serum',
  },
  cream: {
    slug: 'gezichtscreme-zonder-parfum', kind: 'cream' as const,
    product: 'Gezichtscrème zonder parfum',
    type: 'Crème voor overdag met natriumhyaluronaat en glycerine.',
    fragrance: 'Parfumvrij',
    routine: 'Gebruik de crème na het reinigen of over een serum. Breng overdag daarna je zonbescherming aan.',
    category: '/shop/gezicht/gezichtscremes#vergelijken', label: 'Vergelijk crèmes',
  },
}

const matchFor: Record<string, keyof typeof options> = {
  'the-ordinary': 'serum', cerave: 'cream', 'la-roche-posay': 'cream', vichy: 'serum',
  neutrogena: 'gel', 'paulas-choice': 'serum', 'indeed-labs': 'gel',
  'ochtend-of-avond': 'serum', 'met-niacinamide': 'gel', 'met-retinol': 'cream',
  'onder-make-up': 'gel', mannen: 'cream', 'serum-of-creme': 'cream',
  'vochtarme-huid': 'serum', winter: 'cream', 'vette-huid': 'gel', 'gel-serum': 'gel',
}

const readNext: Record<string, string[]> = {
  'ochtend-of-avond': ['onder-make-up', 'met-retinol'],
  'met-niacinamide': ['vette-huid', 'met-retinol'],
  'met-retinol': ['met-niacinamide', 'vochtarme-huid'],
  'onder-make-up': ['gel-serum', 'ochtend-of-avond'],
  mannen: ['ochtend-of-avond', 'serum-of-creme'],
  'serum-of-creme': ['gel-serum', 'vochtarme-huid'],
  'vochtarme-huid': ['winter', 'serum-of-creme'],
  winter: ['vochtarme-huid', 'serum-of-creme'],
  'vette-huid': ['met-niacinamide', 'onder-make-up'],
  'gel-serum': ['serum-of-creme', 'onder-make-up'],
}

const nextStep: Record<string, [string, string]> = {
  'ochtend-of-avond': ['/journal/vitamine-c-serum-gids#vraag-vitamine-c-hoe-vaak', 'Hoe vaak gebruik je vitamine C?'],
  'met-niacinamide': ['/journal/niacinamide-serum-gids', 'Wat doet niacinamide?'],
  'met-retinol': ['/journal/retinol-beginners-gids', 'Hoe begin je met retinol?'],
  'onder-make-up': ['/routine/tint-kiezen', 'Welke tint past bij je?'],
  mannen: ['/routine/douche-en-baard', 'Verzorging voor je baard'],
  'serum-of-creme': ['/routine/creme-kiezen', 'Welke crème past erbij?'],
  'vochtarme-huid': ['/journal/huidbarriere-herstellen', 'Hoe verzorg je de huidbarrière?'],
  winter: ['/journal/droge-huid-routine-verzorging', 'Je routine bij een droge huid'],
  'vette-huid': ['/journal/porieen-verkleinen-tips', 'Wat kun je doen aan zichtbare poriën?'],
  'gel-serum': ['/routine/serum-of-olie', 'Vergelijk serum en olie'],
}

function ProductCard({ topic, choice }: { topic: string; choice?: PricedChoice }) {
  const match = options[matchFor[topic] || 'serum']
  const path = choice?.href ?? '/products/' + match.slug
  const next = nextStep[topic]
  return (
    <aside className="sx-product" aria-label="Passend bij dit onderwerp">
      <Link href={path} aria-label={'Bekijk ' + match.product}>
        <figure>
          <Image src={choice?.photo ?? '/ontwerpen/' + match.slug + '.webp'} style={choice?.photo ? { objectFit: 'contain' } : undefined} alt="" fill sizes="(max-width: 760px) 90vw, 29vw" />
        </figure>
      </Link>
      <div>
        <h2>{match.product}</h2>
        <p>{match.routine}</p>
        <Link className="action" href={path}>Bekijk het product</Link>
        <Link className="text-link" href={match.category}>{match.label}</Link>
        {next && <Link className="text-link" href={next[0]}>{next[1]}</Link>}
      </div>
    </aside>
  )
}

function GuideFaq({ items }: { items: SeoFaq[] }) {
  return (
    <section className="sx-faq">
      <VraagAnker article={items[0]?.q ?? ''} />
      <h2>Veelgestelde vragen</h2>
      <div className="accordions">
        {items.map((f) => (
          <details key={f.q} id={f.id}>
            <summary>
              {f.q}
              <Plus size={19} />
            </summary>
            <p>{f.a}</p>
            {f.link && <p><a className="text-link" href={f.link[1]}>{f.link[0]}</a></p>}
            {f.sources?.map(([label, url]) => (
              <p className="reference" key={url}><a href={url}>{label}</a></p>
            ))}
          </details>
        ))}
      </div>
    </section>
  )
}

function Topics({ guide }: { guide: SeoGuide }) {
  const related = readNext[guide.slug] ?? []
  return (
    <nav className="sx-related" aria-label="Meer over hyaluronzuur">
      <h2>Verder lezen</h2>
      <ul>
        {related.map((slug) => {
          const g = guides.find((item) => item.slug === slug)
          if (!g) return null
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

export function GuidePage({ guide }: { guide: SeoGuide }) {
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
            {guide.slug === 'ochtend-of-avond' && <ArticlePick kind="hydration" />}
            <Link className="text-link" href={'/serumtest?via=' + via}>
              Kies je serum en bewaar je routinekaart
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
            {guide.slug === 'ochtend-of-avond' && (
              <p>
                Gebruik je Hyaluronic Acid 2% + B5?{' '}
                <a className="text-link" href="/alternatives/the-ordinary#vraag-ordinary-b5">Herken je versie van The Ordinary</a>
              </p>
            )}
            <GuideFaq items={guide.faq} />
            <RelatedQuestions slug={guide.slug} />
            <p className="reference">
              Meer informatie bij <a href={guide.source[1]}>{guide.source[0]}</a>.
            </p>
          </article>
          <ProductCard topic={guide.slug} />
        </div>
        <Topics guide={guide} />
      </main>
    </Frame>
  )
}

export async function CompetitorPage({ c }: { c: Competitor }) {
  const via = 'vs-' + c.slug
  const title = c.headline
  const match = options[matchFor[c.slug] || 'serum']
  const choices = await comparisonPrices([match.slug])
  const choice = choices[0]
  const crumbs: Trail = [
    ['Home', '/'],
    ['Serums vergelijken', '/alternatives'],
    [c.brand, '/alternatives/' + c.slug],
  ]
  const faq = [
    ...questionsForBrand(c.slug),
    { q: 'Waar moet ik op letten bij ' + c.brand + '?', a: c.note },
    {
      q: 'Waar past ' + match.product + ' in mijn routine?',
      a: match.routine,
    },
  ]
  return (
    <Frame>
      <main className="sx">
        <TrailHead crumbs={crumbs} faq={faq} headline={title} description={c.decision} sources={c.inci ? [c.source, c.inci] : [c.source]} />
        <header className="sx-head sx-compare" data-sticky-start>
          <div>
            <h1>{title}</h1>
            <p className="lead">{c.decision}</p>
            {choice && (
              <Link className={pickStyle.pick} prefetch={false} href={choice.href}>
                {choice.photo && <Image src={choice.photo} width={72} height={92} sizes="(max-width: 415px) 54px, 72px" alt="" />}
                <span>
                  <strong>MAUYI {match.product}</strong>
                  <small>{match.fragrance === 'Parfumvrij' ? 'Parfumvrij · ' : ''}Gratis bezorging in Nederland</small>
                  <b>Bekijk {match === options.cream ? 'crème' : match === options.gel ? 'gel' : 'serum'} · {choice.ml} ml · €{choice.price.toLocaleString('nl-NL')}</b>
                </span>
              </Link>
            )}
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
                  <strong>{match.product}</strong>
                  <p>{match.type}</p>
                  <p>{match.fragrance}</p>
                  <Link className="text-link" href={choice?.href ?? '/products/' + match.slug}>Bekijk product en gebruik</Link>
                </section>
              </div>
              <p>{c.tip}</p>
            </section>
            <PriceCompare label={c.brand} choices={choices} />
            <GuideFaq items={faq} />
          </article>
          <ProductCard topic={c.slug} choice={choice} />
        </div>
        <nav className="sx-related" aria-label="Andere vergelijkingen">
          <h2>Verder vergelijken</h2>
          <ul>
            <li>
              <Link href={HUB_URL + '#vergelijken'}>Alle producten in één tabel</Link>
            </li>
            <li>
              <Link href="/shop/gezicht/serums" prefetch={false}>MAUYI-serums per formule en formaat</Link>
            </li>
            {competitors
              .filter((x) => x.slug !== c.slug)
              .map((x) => (
                <li key={x.slug}>
                  <Link href={'/alternatives/' + x.slug} prefetch={false}>{x.brand} {x.product}</Link>
                </li>
              ))}
            <li>
              <Link href={'/serumtest?via=' + via}>Kies je gezichtsserum</Link>
            </li>
          </ul>
        </nav>
      </main>
    </Frame>
  )
}

export async function HubPage() {
  const choices = await comparisonPrices([options.gel.slug, options.serum.slug, options.cream.slug])
  const crumbs: Trail = [
    ['Home', '/'],
    ['Hyaluronzuur', HUB_URL],
  ]
  const title = 'Welk hyaluronzuurserum past bij jou?'
  const intro =
    'Al een dagcrème in huis? Vergelijk de serums en gels voor eronder. Liever één hydraterende stap? Bekijk dan de crèmes.'
  const products = [
    ...Object.values(options).map(({ slug, product, type, fragrance, kind }) => ({
      slug, brand: 'MAUYI', product, type, fragrance, kind,
    })),
    ...competitors.map(({ slug, brand, product, type, fragrance, kind }) => ({
      slug, brand, product, type, fragrance, kind,
    })),
  ].sort((a, b) => a.brand.localeCompare(b.brand, 'nl') || a.product.localeCompare(b.product, 'nl'))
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
                Vergelijk 10 producten
              </a>
              <a className="text-link" href="#prijs">Vergelijk per ml</a>
              <a className="text-link" href="#gidsen">
                Lees de gidsen
              </a>
            </div>
          </div>
          <figure>
            <Image
              src="/editorial-texture.jpg"
              alt="Een druppel uit een pipet"
              fill
              sizes="(max-width:760px) 100vw, 40vw"
              priority
            />
          </figure>
        </header>
        <div className="sx-table-area">
          <ProductTable products={products} choices={choices} />
        </div>
        <div className="sx-body">
          <article>
            <PriceCompare choices={choices} />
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
                <li>
                  <a href="/journal/hyaluronzuur-serum-gids#vraag-hyaluronic-acid">Wat doet Hyaluronic Acid voor je huid?</a>
                </li>
                <li>
                  <a href="/journal/hyaluronzuur-serum-gids#vraag-hyaluron-concentratie">Is een hogere concentratie hyaluronzuur beter?</a>
                </li>
                <li>
                  <a href="/journal/hyaluronzuur-serum-gids#vraag-hyaluron-puur">Hoeveel puur hyaluronzuur zit er in een serum?</a>
                </li>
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
          <ProductCard topic="hub" />
        </div>
      </main>
    </Frame>
  )
}
