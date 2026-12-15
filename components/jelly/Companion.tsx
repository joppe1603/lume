import Link from 'next/link'
import Image from 'next/image'
import {
  PRODUCTS,
  companionPath,
  readSelection,
  pairedWith,
  JELLY_URL,
  jellyOffer,
  selectionPath,
  type Companion,
} from '@/lib/jelly'
import { companionInci } from '@/lib/companion-inci'
import { jellySalesOpen } from '@/lib/jelly-service'
import { SITE_URL } from '@/lib/site-metadata'
import { ProductSteps } from '@/components/mauyi/Collection'
import StickyBuy from '@/components/mauyi/StickyBuy'
import { LaunchButton } from '@/components/mauyi/LaunchPanel'
import { Plus } from '@/components/mauyi/icons'
import { Frame } from './Store'
import ProductGallery, { ProductTargets } from './ProductGallery'
import { ShareDuo } from './Share'
import './companion.css'

const detail = {
  milk: {
    code: 'melk',
    via: 'reinigingsmelk',
    category: 'Reinigen',
    position: '01',
    intro:
      'Een zachte reinigingsmelk die je over je gezicht masseert en met water afspoelt. Voor het verwijderen van make-up en vuil, vóór je serum.',
    title: 'Hoe gebruik je reinigingsmelk?',
    method: [
      'Verdeel een beetje melk over je gezicht. Masseer met je vingertoppen, ook langs de haarlijn en kaak.',
      'Spoel de melk af met water en dep je gezicht droog met een schone handdoek.',
      'Breng een dun laagje Jelly Serum aan. Gebruik daarna je eigen crème of de dagcrème van MAUYI.',
    ],
    formula:
      'Zonnebloemolie staat direct na water op de ingrediëntenlijst. Verder vind je er onder meer glycerine, sheaboter en jojobaolie. De formule bevat parfum en bergamotolie.',
    question: 'Laat je de melk op je gezicht zitten?',
    answer:
      'Spoel deze reinigingsmelk na het inmasseren af met water. Gebruik je liever je eigen reiniger? Dan kun je het serum ook met alleen de dagcrème kiezen.',
    pack: 'Je krijgt één witte pompflacon van 190 ml bij je serum. De reinigingsmelk heeft geen apart doosje.',
    photos: [
      {
        src: '/jelly/reinigingsmelk.webp',
        label: 'De pompflacon',
        alt: 'MAUYI Reinigingsmelk in een witte pompflacon van 190 ml',
      },
      {
        src: '/jelly/reinigingsmelk-gebruik.webp',
        label: 'In gebruik',
        alt: 'Een hand bij het pompje van de reinigingsmelk aan een wastafel',
      },
      {
        src: '/jelly/reinigingsmelk-achterzijde.webp',
        label: 'Achterzijde',
        alt: 'Het etiket op de achterzijde van de reinigingsmelk',
      },
    ],
    legend: '➀ Van biologische landbouw. ➁ Van natuurlijke etherische oliën.',
  },
  cream: {
    code: 'dagcreme',
    via: 'dagcreme',
    category: 'Verzorgen',
    position: '03',
    intro:
      'Een dagcrème met glycerine, hyaluronzuur en bisabolol voor de normale tot droge huid. Breng haar na het Jelly Serum aan.',
    title: 'Wat komt eerst, serum of dagcrème?',
    method: [
      'Reinig je gezicht en dep het droog. Breng het Jelly Serum in een dun laagje aan.',
      'Wacht tot de gel niet meer nat aanvoelt. Verdeel de dagcrème met je vingertoppen over je gezicht.',
      'Gebruik overdag apart je zonbescherming. Breng make-up pas daarna aan, als je die draagt.',
    ],
    formula:
      'De formule begint met aloë vera en bevat onder meer jojobaolie en glycerine. Op het etiket vind je twee vormen van hyaluronzuur, Hydrolyzed Hyaluronic Acid en Sodium Hyaluronate. De crème bevat parfum.',
    question: 'Heeft deze dagcrème een SPF?',
    answer:
      'Voor deze dagcrème is geen SPF opgegeven. Gebruik overdag ook je eigen zonbescherming. Bevalt je huidige dagcrème? Dan kun je voor het serum met de reinigingsmelk kiezen.',
    pack: 'Je krijgt één witte pompflacon van 50 ml in een kartonnen doosje bij je serum.',
    photos: [
      {
        src: '/jelly/dagcreme.webp',
        label: 'Flacon en doos',
        alt: 'MAUYI Dagcrème in een witte pompflacon van 50 ml met doosje',
      },
      {
        src: '/jelly/dagcreme-textuur.webp',
        label: 'Sfeerbeeld',
        alt: 'Witte pompflacon met een streep crème op licht natuursteen',
      },
      {
        src: '/jelly/dagcreme-pomp.webp',
        label: 'Het pompje',
        alt: 'De korte pomp van de witte dagcrèmeflacon',
      },
      {
        src: '/jelly/dagcreme-achterzijde.webp',
        label: 'Achterzijde',
        alt: 'De achterkant van het doosje en de dagcrèmeflacon',
      },
    ],
    legend:
      '➀ Van biologische landbouw. ➁ Gemaakt met biologische ingrediënten. ➂ Van natuurlijke etherische oliën.',
  },
} as const

export type CompanionProps = { searchParams: { set?: string | string[]; extra?: string | string[] } }
export default async function CompanionPage({ id, searchParams }: { id: Companion } & CompanionProps) {
  const { pack, extras } = readSelection(searchParams.set, searchParams.extra)
  const selected = pairedWith(id, extras)
  const other = id === 'milk' ? 'cream' : 'milk'
  const personal = pack !== 'single' || selected === 'both'
  const copy = detail[id]
  const product = PRODUCTS[id]
  const alternative = PRODUCTS[id === 'cream' ? 'milk' : 'cream']
  const offer = jellyOffer(pack, selected)
  const routine = jellyOffer(pack, 'both')
  const href = selectionPath(pack, selected, copy.via)
  const sales = await jellySalesOpen()
  const photos = [
    ...copy.photos,
    { src: '/jelly/routine-set.webp', alt: 'Reinigingsmelk, Jelly Serum en dagcrème', label: 'Samen' },
  ]
  // The actual offer is a set. No standalone sale of either companion.
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': SITE_URL + product.path + '#combinatie',
    name: 'MAUYI · ' + offer.contents,
    description: offer.contents + ' op één Nederlands adres. Het serum bevat 30 ml per flacon.',
    image: [
      SITE_URL + product.image,
      SITE_URL + offer.image,
      ...(selected === 'both' ? [SITE_URL + alternative.image] : []),
    ],
    brand: { '@type': 'Brand', name: 'MAUYI' },
    url: SITE_URL + product.path,
    offers: {
      '@type': 'Offer',
      price: offer.total,
      priceCurrency: 'EUR',
      url: SITE_URL + selectionPath(pack, selected),
      availability: sales ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  }
  return (
    <Frame>
      <main className="companion-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <section className="product-view" aria-labelledby="companion-title">
          <ProductGallery photos={photos} />
          <ProductTargets />
          <div className="companion-info" id="set-info">
            <p className="collection-kicker">
              Stap {copy.position} &nbsp; / &nbsp; {copy.category}
            </p>
            <h1 id="companion-title">{product.name}</h1>
            <p className="companion-unit">
              {product.ml} ml &nbsp; / &nbsp; €{product.price} bij het serum
            </p>
            <p className="lead">{copy.intro}</p>
            <div className="companion-choice" data-buy-panel id="combinatie">
              <h2>{personal ? offer.contents : 'Jelly Serum en ' + product.name}</h2>
              <p>
                {personal
                  ? 'Je houdt je gekozen aantal serums. '
                  : '30 ml + ' + product.ml + ' ml op één Nederlands adres. '}
                {product.name} is alleen bij het serum verkrijgbaar.
              </p>
              <div>
                <b>€{offer.total}</b>
                <span>Inclusief btw en bezorging</span>
              </div>
              <Link className="action" href={href}>
                Bekijk je set van €{offer.total}
              </Link>
              {!sales && (
                <LaunchButton className="text-link" source={copy.code}>
                  Mail me bij de lancering
                </LaunchButton>
              )}
            </div>
            <div className="accordions product-details">
              <details id="ingredienten">
                <summary>
                  Ingrediënten en parfum
                  <Plus size={19} />
                </summary>
                <p>{copy.formula}</p>
                <p lang="en" className="companion-inci">
                  {companionInci[id]}.
                </p>
                <p>{copy.legend} Controleer ook het etiket bij ontvangst.</p>
              </details>
              <details>
                <summary>
                  Wat zit er in het pakket?
                  <Plus size={19} />
                </summary>
                <p>
                  {copy.pack} De afbeeldingen van de voor- en achterkant komen van de producent. De
                  sfeerbeelden zijn met AI gemaakt.
                </p>
                <Link href="/retourbeleid">Bezorging en retourneren</Link>
              </details>
              <details>
                <summary>
                  {copy.question}
                  <Plus size={19} />
                </summary>
                <p>{copy.answer}</p>
                <Link href={companionPath(other, pack, extras)}>
                  Bekijk de {alternative.name.toLocaleLowerCase('nl')}
                </Link>
              </details>
            </div>
          </div>
        </section>
        <section className="companion-method" id="gebruik">
          <div>
            <h2 className="heading">{copy.title}</h2>
            <ol>
              {copy.method.map((step, i) => (
                <li key={step}>
                  <span aria-hidden="true">0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <Link href="/routine" className="text-link">
              Zo bouw je je ochtendroutine op
            </Link>
          </div>
          <figure>
            <Image
              src={copy.photos[1].src}
              alt={copy.photos[1].alt}
              fill
              sizes="(max-width:800px) 100vw, 50vw"
            />
          </figure>
        </section>
        <ProductSteps active={id} />
        <section data-hide-sticky className="companion-bundle" aria-labelledby="companion-bundle-title">
          <div>
            <h2 className="heading" id="companion-bundle-title">
              {pack === 'single' ? 'Alle drie' : 'Je volledige set'} voor €{routine.total}
            </h2>
            <p>
              {selected === 'both'
                ? 'De twee aanvullingen zitten al in je keuze.'
                : 'Voeg ook de ' +
                  alternative.name.toLocaleLowerCase('nl') +
                  ' toe voor €' +
                  (routine.total - offer.total) +
                  ' extra.'}{' '}
              Je krijgt één reinigingsmelk en één dagcrème. Daarmee bespaar je €4 op de twee aanvullingen.
            </p>
          </div>
          <div>
            <Link className="action" href={selectionPath(pack, 'both', copy.via)}>
              Bekijk de complete set
            </Link>
            <ShareDuo pack={pack} extras="both" label="Deel de routine" />
            <Link className="text-link" href={JELLY_URL + '?via=' + copy.via}>
              Alleen het serum · €52
            </Link>
          </div>
        </section>
      </main>
      <StickyBuy
        sales={sales}
        href="#set-info"
        via={copy.via}
        bundle={{ href, total: offer.total, count: offer.quantity + offer.selected.length }}
      />
    </Frame>
  )
}
