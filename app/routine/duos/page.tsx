import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Frame } from '@/components/jelly/Frame'
import { DuoCard } from '@/components/collectie/DuoCard'
import { pairs, pairFor } from '@/lib/collectie/duos'
import { collectionPreview } from '@/lib/collectie'
import { liveCatalog } from '@/lib/live-catalog'
import { pageMetadata, SITE_URL } from '@/lib/site-metadata'
import '@/components/collectie/collectie.css'
import css from '@/components/collectie/Duo.module.css'

export const dynamic = 'force-dynamic'
const path = '/routine/duos'
const title = 'Verzorgingsduo’s voor gezicht, haar en lichaam'
const description = 'Kies twee producten die je na elkaar gebruikt, van krullenshampoo en conditioner tot toner en hyalurongel. Bekijk de prijs per stuk en samen.'
export const metadata = pageMetadata(path, title, description, '/collectie/ritueel.webp')

export default async function Duos() {
  if (!collectionPreview) notFound()
  const stock = await liveCatalog()
  const duos = pairs.flatMap(pair => pairFor(pair, stock) ?? [])
  const trail = [['/', 'Home'], ['/routine', 'Routines'], [path, 'Duo’s']]
  const groups = ['Gezicht', 'Haar', 'Lichaam'].filter(name => duos.some(d => d.category === name))
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([url, name], i) => ({
      '@type': 'ListItem', name, position: i + 1, item: SITE_URL + url,
    })),
  }
  return (
    <Frame>
      <main className={'mc-wrap mc-page ' + css.wrap}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <nav className="mc-crumbs" aria-label="Kruimelpad">
          <Link href="/">Home</Link><Link href="/routine">Routines</Link><span aria-current="page">Duo’s</span>
        </nav>
        <header className={css.head}>
          <h1>Verzorgingsduo’s</h1>
          <p>Kies twee stappen voor je routine. Je ziet de losse prijzen en wat je samen betaalt.</p>
        </header>
        {duos.length > 0 ? <>
          <nav className={css.jump} aria-label="Kies je verzorging">
            {groups.map(name => <a key={name} href={'#' + duos.find(d => d.category === name)?.slug}>{name}</a>)}
          </nav>
          <div className={css.list}>
            {groups.flatMap(name => duos.filter(d => d.category === name)).map((duo, i) =>
              <DuoCard key={duo.slug} duo={duo} first={i === 0} />
            )}
          </div>
        </> : <p>De duo’s zijn op dit moment niet beschikbaar. <Link href="/shop" className="text-link">Bekijk de winkel</Link></p>}
        <footer className={css.foot}>
          <h2>Zelf iets kiezen?</h2>
          <Link className="text-link" href="/keuzehulp">Open de keuzehulp</Link>
          <Link className="text-link" href="/shop">Alle producten bekijken</Link>
        </footer>
      </main>
    </Frame>
  )
}
