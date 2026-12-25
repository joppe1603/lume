import { deliveryTime } from '@/lib/levertijd'
import { brandPage } from '@/lib/brand-identity'
import { storeDepartments } from '@/lib/collectie/store'
import Image from 'next/image'
import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import { Frame } from '@/components/jelly/Frame'
import { shelves } from '@/lib/collectie/themas'
import BasisKnop from '@/components/collectie/BasisKnop'
import { cardOffer, Mood, ProductCard, ThemaLinks } from '@/components/collectie/Collection'
import { collectionPreview, groupUrl, productLinks, productUrl } from '@/lib/collectie'
import Hero from '@/components/Hero'
import './etalage.css'

export const metadata = pageMetadata(
  '/',
  'MAUYI | Huidverzorging, haarverzorging en make-up',
  'Shop verzorging voor gezicht, haar en lichaam, van serum tot krullenshampoo. Vergelijk formules en kies je make-uptint. Gratis bezorging in Nederland.',
  '/merk/kust.webp',
)

const starters = [
  { slug: 'gezicht-lichaam-reiniger', title: 'Eén fles voor gezicht en lichaam', text: 'Zachte vanillegeur, schuimt licht op. Handig onder de douche en in je sporttas.' },
  { slug: 'krullenverzorging-3-in-1', title: 'Conditioner, masker en leave-in', text: 'Voor krullen. Uitspoelen, laten intrekken of laten zitten: je kiest per wasdag.' },
  { slug: 'peptidencreme', title: 'Eén crème voor dag en nacht', text: 'Met peptiden en hyaluronzuur, voor de rijpere huid.' },
  { slug: 'hand-en-bodywash', title: 'Voor wastafel én douche', text: 'Vier geuren, van grapefruit tot patchoeli en vanille.' },
  { slug: 'cc-stick-ceramiden', title: 'Kleur zonder kwast', text: 'Een stick in vier tinten die je met je vingers verdeelt.' },
]
const basics = ['gezicht-lichaam-reiniger', 'peptidencreme', 'krullenverzorging-3-in-1']
export default function Home() {
  const first = starters.flatMap((lead) => productLinks([lead.slug]).map((item) => ({ item, lead })))
  const basic = productLinks(basics).flatMap((item) => {
    const offer = cardOffer(item)
    return offer ? [{ item, ...offer }] : []
  })
  const basicTotal = basic.reduce((sum, { price }) => sum + price, 0)
  const showBasics = basic.length === basics.length
  return (
    <Frame>
      <main className="ma-start">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandPage('WebPage', '/', 'MAUYI | Huidverzorging, haarverzorging en make-up')) }} />
        <Hero />
        <section id="begin" aria-labelledby="begin-titel" className="ma-begin">
          <h2 id="begin-titel">Begin met één</h2>
          <p>Vijf producten om MAUYI te leren kennen. Kies wat je binnenkort toch moet vervangen.</p>
          <div className="ma-begin-products">
            {first.map(({ item, lead }) => <ProductCard key={item.slug} item={item} lead={lead} />)}
          </div>
        </section>
        {showBasics && (
          <section id="basis" aria-labelledby="basis-titel" className="ma-basics">
            <div>
              <h2 id="basis-titel">De Basis</h2>
              <p>Drie producten voor je gezicht, lichaam en krullen. Je kiest ze los of neemt ze alle drie.</p>
              <ul>
                {basic.map(({ item, price }) => (
                  <li key={item.slug}><Link href={productUrl(item)}>{item.name}</Link><strong>€{price}</strong></li>
                ))}
              </ul>
              <p className="ma-basics-total"><span>Samen, met gratis bezorging</span><strong>€{basicTotal}</strong></p>
              <p className="ma-basics-term">Levertijd: {deliveryTime}</p>
              <BasisKnop items={basic.map(({ id, price }) => ({ id, price }))} total={basicTotal} />
            </div>
            <div className="ma-basics-photos">
              {basic.map(({ item }) => (
                <Link key={item.slug} href={productUrl(item)} prefetch={false} tabIndex={-1} aria-hidden="true">
                  <Image src={`/productfotos/${item.slug}/0.jpg`} alt="" width={600} height={796} sizes="(max-width: 760px) 30vw, 17vw" />
                </Link>
              ))}
            </div>
          </section>
        )}
        {collectionPreview && (
          <section aria-labelledby="genres" className="ma-groups">
            <div className="ma-home-heading">
              <h2 id="genres">En daarna de rest</h2>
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
        <section className="ma-know" aria-labelledby="weten">
          <h2 id="weten">Goed om te weten</h2>
          <div>
            <article>
              <h3>Van wie is MAUYI?</h3>
              <p>MAUYI is een Nederlands merk van Clamz. Bij ons kun je terecht met vragen, klachten en retouren.</p>
              <Link href="/waarom-mauyi" className="text-link">Over MAUYI</Link>
            </article>
            <article>
              <h3>Waar komt het vandaan?</h3>
              <p>Onze partner Selfnamed maakt en verpakt je bestelling in Letland en stuurt die naar je toe.</p>
              <Link href="/faq#zoeken" className="text-link">Zoek een antwoord</Link>
            </article>
            <article>
              <h3>Wat zit erin?</h3>
              <p>Bij elk verzorgingsproduct dat je kunt bestellen staat de volledige ingrediëntenlijst. Het etiket op je verpakking is leidend.</p>
              <Link href="/ingredients" className="text-link">Bekijk ingrediënten</Link>
            </article>
          </div>
        </section>
        <section className="ma-help" aria-labelledby="hulp">
          <h2 id="hulp">Weet je niet waar je moet beginnen?</h2>
          <p>In drie stappen kies je een product of een routine die bij je past.</p>
          <Link href="/keuzehulp" className="action">Start de keuzehulp</Link>
        </section>
      </main>
    </Frame>
  )
}
