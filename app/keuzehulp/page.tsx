import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Frame } from '@/components/jelly/Frame'
import { collectionPreview, departments, groupUrl, guideList, guideUrl } from '@/lib/collectie'
import { decisionTree } from '@/lib/collectie/keuze'
import { pageMetadata } from '@/lib/site-metadata'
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
        <nav className="mc-crumbs" aria-label="Kruimelpad">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <span aria-current="page">Keuzehulp</span>
        </nav>
        <Finder tree={decisionTree()} />
        <section className="mc-block mc-compare">
          <h2>Zelf vergelijken</h2>
          <div>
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
