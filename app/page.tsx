import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import { SavedOnReturn } from '@/components/jelly/KeepChoice'
import { Frame } from '@/components/jelly/Frame'
import { Mood, ProductCard } from '@/components/collectie/Collection'
import { collectionPreview, departments, groupUrl, productLinks, guideList } from '@/lib/collectie'
import Hero from '@/components/Hero'
import RoutineShelf from '@/components/collectie/RoutineShelf'
import './etalage.css'

export const metadata = pageMetadata(
  '/',
  'MAUYI | Verzorging voor huid en haar, make-up en cadeaus',
  'Ontdek de verzorging van MAUYI voor je gezicht, haar en lichaam. Vergelijk texturen, kleuren en formaten en kies de stappen die jij wilt gebruiken.',
  '/merk/kust.webp',
)

const moments = [
  {
    title: 'Je ochtend',
    lead: 'Van reinigingsmelk tot dagcrème',
    guide: 'ochtend',
    label: 'Stel je ochtendset samen',
    slugs: ['reinigingsmelk', 'jelly-serum', 'dagcreme'],
  },
  {
    title: 'Krullen',
    lead: 'Wassen, verzorgen en in model brengen',
    guide: 'krullen',
    label: 'Bekijk de wasroutine',
    slugs: ['krullenshampoo', 'krullenverzorging-3-in-1', 'krullenmist'],
  },
  {
    title: 'Na het douchen',
    lead: 'Kies tussen een serum, crème of olie',
    guide: 'lichaam',
    label: 'Vergelijk de texturen',
    slugs: ['lichaamsserum', 'bodycreme-ureum-panthenol', 'omega-lichaamsolie'],
  },
  {
    title: 'Make-up',
    lead: 'Een lichte basis of meer dekking',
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
        <Hero finder={collectionPreview} />
        <SavedOnReturn />
        {collectionPreview && (
          <section aria-labelledby="genres" className="ma-groups">
            <div className="ma-home-heading">
              <h2 id="genres">De collectie</h2>
              <Link className="text-link" href="/shop">
                Alle producten
              </Link>
            </div>
            <nav aria-label="Kies een categorie" className="ma-categories">
              {departments.map((g) => (
                <Link key={g.slug} prefetch={false} href={groupUrl(g)}>
                  <span>
                    <Mood group={g} />
                  </span>
                  <span>{g.name}</span>
                </Link>
              ))}
            </nav>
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
            <img src="/merk/geven.webp" alt="" width="1400" height="950" loading="lazy" />
            <div>
              <h2>Voor wie kies je?</h2>
              <p>
                Een set voor haar krullen, een geur voor zijn nieuwe huis of badzout voor je eigen vrije
                avond.
              </p>
              <Link href="/keuzehulp#sets" className="action">
                Vind een cadeau
              </Link>
            </div>
          </section>
        )}
      </main>
    </Frame>
  )
}
