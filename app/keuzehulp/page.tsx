import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Frame } from '@/components/jelly/Frame'
import { collectionPreview, departments, groupUrl, guideList, guideUrl } from '@/lib/collectie'
import { decisionTree } from '@/lib/collectie/keuze'
import { pageMetadata, SITE_URL } from '@/lib/site-metadata'
import Finder from './Finder'
import '@/components/collectie/collectie.css'
import '@/components/collectie/advies.css'
import './finder.css'

export const metadata = pageMetadata(
  '/keuzehulp',
  'Keuzehulp voor je verzorging en cadeaus',
  'Welke shampoo past bij je wasdag? Welk serum past onder je crème? Kies in drie stappen een product, vergelijk een alternatief of ontdek een passende set.',
  '/collectie/sfeer.webp',
)

export default function ChoicePage() {
  if (!collectionPreview) notFound()
  return (
    <Frame>
      <main className="mc-wrap mc-page mc-finder">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [['/', 'Home'], ['/shop', 'Shop'], ['/keuzehulp', 'Keuzehulp']].map(([path, name], i) => ({
            '@type': 'ListItem', name, position: i + 1, item: SITE_URL + path,
          })),
        }) }} />
        <nav className="mc-crumbs" aria-label="Kruimelpad">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <span aria-current="page">Keuzehulp</span>
        </nav>
        <Finder tree={decisionTree()} />
        <section className="mc-block mc-compare">
          <h2>Zelf vergelijken</h2>
          <div>
            <Link href="/shop/gezicht/serums" prefetch={false}>Serums vergelijken</Link>
            <Link href="/shop/gezicht/gezichtscremes" prefetch={false}>Dag- of nachtcrème</Link>
            <Link href="/shop/haar/shampoo" prefetch={false}>Shampoo kiezen</Link>
            {departments.map((g) => (
              <Link key={g.slug} href={groupUrl(g)} prefetch={false}>
                {g.title}
              </Link>
            ))}
            {guideList
              .filter((g) => ['krullen', 'ochtend', 'reinigen', 'geur', 'tint-kiezen'].includes(g.slug))
              .map((g) => (
                <Link key={g.slug} href={guideUrl(g)} prefetch={false}>
                  {g.title}
                </Link>
              ))}
          </div>
        </section>
      </main>
    </Frame>
  )
}
