import { brandPage } from '@/lib/brand-identity'
import { storeDepartments } from '@/lib/collectie/store'
import Image from 'next/image'
import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import { Frame } from '@/components/jelly/Frame'
import { shelves } from '@/lib/collectie/themas'
import { Mood, ProductCard, ThemaLinks } from '@/components/collectie/Collection'
import { collectionPreview, groupUrl, productLinks, guideList } from '@/lib/collectie'
import Hero from '@/components/Hero'
import RoutineShelf from '@/components/collectie/RoutineShelf'
import './etalage.css'

export const metadata = pageMetadata(
  '/',
  'MAUYI | Huidverzorging, haarverzorging en make-up',
  'Shop verzorging voor gezicht, haar en lichaam, van serum tot krullenshampoo. Vergelijk formules en kies je make-uptint. Gratis bezorging in Nederland.',
  '/merk/kust.webp',
)

const moments = [
  {
    title: 'Gezicht',
    lead: 'Van reinigingsmelk tot dagcrème',
    guide: 'ochtend',
    label: 'Bekijk de ochtendroutine',
    slugs: ['reinigingsmelk', 'vitamine-c-serum', 'dagcreme'],
  },
  {
    title: 'Krullen',
    lead: 'Wassen, verzorgen en in model brengen',
    guide: 'krullen',
    label: 'Bekijk de wasroutine',
    slugs: ['krullenshampoo', 'krullenverzorging-3-in-1', 'krullenmist'],
  },
  {
    title: 'Lichaam',
    lead: 'Kies tussen een serum, crème of olie',
    guide: 'lichaam',
    label: 'Vergelijk de texturen',
    slugs: ['lichaamsserum', 'bodycreme-ureum-panthenol', 'omega-lichaamsolie'],
  },
  {
    title: 'Make-up',
    lead: 'Van een vleugje kleur tot meer dekking',
    guide: 'tint-kiezen',
    label: 'Zo kies je je tint',
    slugs: ['cc-stick-ceramiden', 'foundation-peptiden', 'concealer'],
  },
]
export default function Home() {
  const tabs = moments.filter(({ guide }) => guideList.some((g) => g.slug === guide))
  return (
    <Frame>
      <main className="ma-start">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandPage('WebPage', '/', 'MAUYI | Huidverzorging, haarverzorging en make-up')) }} />
        <Hero />
        {collectionPreview && (
          <section aria-labelledby="genres" className="ma-groups">
            <div className="ma-home-heading">
              <h2 id="genres">De collectie</h2>
              <Link className="text-link" href="/shop">
                Alle producten
              </Link>
            </div>
            <nav aria-label="Kies een categorie" className="ma-categories">
              {storeDepartments.map((g) => (
                <Link key={g.slug} prefetch={false} href={groupUrl(g)}>
                  <span>
                    <Mood group={g} />
                  </span>
                  <span>{g.name}</span>
                </Link>
              ))}
            </nav>
            <ThemaLinks name="Verzorging vergelijken" items={shelves.filter(s => ['serums','gezichtscremes','reiniging','shampoo','conditioners','bodycreme-en-olie'].includes(s.slug))} />
          </section>
        )}
        <RoutineShelf tabs={tabs.map(({ slugs, ...tab }) => tab)}>
          {tabs.map(({ guide, slugs }) => (
            <div className="ma-moment-products" key={guide}>
              {productLinks(slugs).map((p) => (
                <ProductCard key={p.slug} item={p} />
              ))}
            </div>
          ))}
        </RoutineShelf>
        {collectionPreview && (
          <section className="ma-giving">
            <Image
              src="/merk/geven.webp"
              alt=""
              width={1562}
              height={1007}
              sizes="(max-width: 760px) 100vw, 53vw"
              loading="lazy"
              fetchPriority="low"
            />
            <div>
              <h2>Een geur voor thuis</h2>
              <p>
                Kies een geurkaars van sojawas voor jezelf of als cadeau.
              </p>
              <Link href="/products/geurkaars-sojawas" className="action">
                Ontdek de geuren
              </Link>
            </div>
          </section>
        )}
        <aside className="ma-brand-note" aria-label="Over MAUYI">
          <p>MAUYI is een Nederlands merk voor gezichtsverzorging, haarverzorging, lichaamsverzorging en make-up.</p>
          <div>
            <Link href="/waarom-mauyi" className="text-link">Over MAUYI</Link>
            <Link href="/faq#zoeken" className="text-link">Zoek een antwoord</Link>
          </div>
        </aside>
      </main>
    </Frame>
  )
}
