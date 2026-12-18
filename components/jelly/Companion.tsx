import { ProductFaq } from '@/components/collectie/ProductDetails'
import ProductChoice from '@/components/collectie/ProductChoice'
import Pluspunten from '@/components/collectie/Pluspunten'
import Link from 'next/link'
import Image from 'next/image'
import {
  PRODUCTS,
  ROUTINE_DISCOUNT,
  companionPath,
  readSelection,
  pairedWith,
  jellyOffer,
  selectionPath,
  type Companion,
} from '@/lib/jelly'
import { companionInci } from '@/lib/companion-inci'
import { canOrder } from '@/lib/offer-state'
import { jellyStatus } from '@/lib/jelly-service'
import { SITE_URL, pageMetadata } from '@/lib/site-metadata'
import { bySlug, collectionPreview, productUrl } from '@/lib/collectie'
import { designFile } from '@/lib/collectie/beeld'
import { guidance } from '@/lib/collectie/advies'
import StickyBuy from '@/components/mauyi/StickyBuy'
import { Plus } from '@/components/mauyi/icons'
import { Frame } from './Frame'
import CreamVariants from './CreamVariants'
import ProductGallery, { ProductTargets } from './ProductGallery'
import './companion.css'

const detail = {
  milk: {
    slug: 'reinigingsmelk',
    category: 'Reinigen',
    title: 'Reinigingsmelk voor je gezicht',
    intro: 'Masseer make-up los met deze melk met zonnebloemolie.',
    methodTitle: 'Op een droge of vochtige huid?',
    method: [
      'Allebei kan. Verdeel de melk met je vingertoppen over je gezicht.',
      'Masseer zachtjes in kleine cirkels. Neem ook je kaaklijn en haarlijn mee.',
      'Spoel af met lauw water en dep je gezicht droog. Je kunt nu je serum aanbrengen.',
    ],
    formula:
      'Zonnebloemolie staat direct na water op de ingrediëntenlijst. De melk bevat ook glycerine, sheaboter, jojobaolie, parfum en bergamotolie.',
    question: 'Kan ik hiermee make-up verwijderen?',
    answer:
      'Ja. Masseer de melk zachtjes over de huid om make-up los te maken. Spoel de melk daarna af, ook als je alleen een klein stukje van je gezicht hebt gereinigd.',
    pack: 'De melk zit in een witte pompflacon van 190 ml zonder apart doosje.',
    extraTitle: 'Heb je al een fijne dagcrème?',
    extraText:
      'Gebruik die gerust na je serum. Wil je ook een crème van MAUYI, bekijk dan de dagcrème met hyaluronzuur.',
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
        alt: 'Ingrediënten en gebruik op de achterkant van de reinigingsmelk',
      },
    ],
    legend: '➀ Van biologische landbouw. ➁ Van natuurlijke etherische oliën.',
  },
  cream: {
    slug: 'dagcreme',
    category: 'Verzorgen',
    title: 'Dagcrème met hyaluronzuur',
    intro: 'Met aloë vera en hyaluronzuur voor de normale tot droge huid.',
    methodTitle: 'Van serum tot zonbescherming',
    method: [
      'Breng je serum aan op een schone huid. Laat het even intrekken.',
      'Verwarm een beetje dagcrème tussen je vingertoppen en masseer in over gezicht en hals.',
      'Breng daarna je zonbescherming aan. Draag je make-up, dan komt die als laatste.',
    ],
    formula:
      'Aloë vera staat vooraan op het etiket. De crème bevat jojobaolie, glycerine, bisabolol, parfum en twee vormen van hyaluronzuur, Hydrolyzed Hyaluronic Acid en Sodium Hyaluronate.',
    question: 'Zit er SPF in de dagcrème?',
    answer:
      'Voor deze crème is geen beschermingsfactor opgegeven. Gebruik overdag ook een apart product met SPF.',
    pack: 'De dagcrème zit in een witte pompflacon van 50 ml in een kartonnen doosje.',
    extraTitle: 'Wat gebruik je vóór je serum?',
    extraText:
      'Je kunt je eigen reiniger houden. Wil je make-up met een melk afspoelen, bekijk dan de reinigingsmelk.',
    photos: [
      {
        src: '/jelly/dagcreme.webp',
        label: 'Flacon en doos',
        alt: 'MAUYI Dagcrème in een witte pompflacon van 50 ml met doosje',
      },
      {
        src: '/jelly/dagcreme-textuur.webp',
        label: 'De crème',
        alt: 'Witte pompflacon met een streep crème op licht natuursteen',
      },
      {
        src: '/jelly/dagcreme-achterzijde.webp',
        label: 'Achterzijde',
        alt: 'De achterkant van het doosje en de dagcrèmeflacon',
      },
      {
        src: '/jelly/dagcreme-pomp.webp',
        label: 'Het pompje',
        alt: 'MAUYI Dagcrème met het korte pompje op de witte flacon',
      },
    ],
    legend:
      '➀ Van biologische landbouw. ➁ Gemaakt met biologische ingrediënten. ➂ Van natuurlijke etherische oliën.',
  },
} as const

export type CompanionProps = {
  searchParams: { set?: string | string[]; extra?: string | string[] }
}

function configuration(id: Companion, values: CompanionProps['searchParams']) {
  const { pack, extras } = readSelection(values.set, values.extra)
  const offer = jellyOffer(pack, pairedWith(id, extras))
  return {
    pack,
    extras,
    offer,
    url: SITE_URL + companionPath(id, pack, extras),
  }
}

export function companionMetadata(id: Companion, { searchParams }: CompanionProps) {
  const product = PRODUCTS[id]
  const copy = detail[id]
  const { offer, url } = configuration(id, searchParams)
  const meta = pageMetadata(
    product.path,
    copy.title + ' · ' + product.ml + ' ml',
    copy.intro + ' ' + offer.contents + ' voor €' + offer.total + ' incl. bezorging in Nederland.',
    copy.photos[0].src,
  )
  return { ...meta, openGraph: { ...meta.openGraph, url } }
}

export default async function CompanionPage({ id, searchParams }: { id: Companion } & CompanionProps) {
  const { pack, extras, offer, url } = configuration(id, searchParams)
  const other = id === 'milk' ? 'cream' : 'milk'
  const copy = detail[id]
  const product = PRODUCTS[id]
  const alternative = PRODUCTS[other]
  const complete = offer.extras === 'both'
  const addedCost = jellyOffer(pack, 'both').total - offer.total
  const href = selectionPath(pack, offer.extras, copy.slug)
  const previous = selectionPath(pack, extras, copy.slug)
  const status = await jellyStatus()
  const sales = status.sales && canOrder(status.offers, pack, offer.extras)
  const item = bySlug.get(copy.slug)
  const advice = item && guidance(item)
  const photos = [
    ...copy.photos,
    ...(complete && pack === 'single'
      ? [
          {
            src: '/jelly/routine-set.webp',
            alt: 'Reinigingsmelk, Jelly Serum en dagcrème',
            label: 'Samen',
          },
        ]
      : []),
  ]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': url + '#combinatie',
    name: 'MAUYI · ' + offer.contents,
    description: offer.contents + ' op één Nederlands adres. Het serum bevat 30 ml per flacon.',
    image: [
      SITE_URL + copy.photos[0].src,
      SITE_URL + offer.image,
      ...(complete ? [SITE_URL + alternative.image] : []),
    ],
    brand: { '@type': 'Brand', name: 'MAUYI' },
    url,
    offers: {
      '@type': 'Offer',
      seller: {
        '@type': 'Organization',
        name: 'Clamz',
        url: SITE_URL + '/voorwaarden',
      },
      price: offer.total,
      priceCurrency: 'EUR',
      url: SITE_URL + selectionPath(pack, offer.extras),
      availability: sales ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  }
  return (
    <Frame>
      <main className={'companion-page companion-' + id}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <section className="product-view" aria-labelledby="companion-title">
          <ProductGallery
            key={id + pack + offer.extras}
            photos={photos}
            campaign={id === 'milk'
              ? { photo: '/ontwerpen/reinigingsmelk.webp', product: 'MAUYI Reinigingsmelk' }
              : { photo: '/ontwerpen/dagcreme.webp', product: 'MAUYI Dagcrème 50 ml' }}
          />
          <ProductTargets />
          <div className="companion-info" id="set-info">
            <div className="companion-meta">
              <a href="#gebruik">
                {copy.category} · {product.ml} ml
              </a>
              {!sales && <span>Nog niet te bestellen</span>}
            </div>
            <h1 id="companion-title">{product.name}</h1>
            <p className="companion-lead">{copy.intro} Bevat parfum.</p>
            <Pluspunten slug={id === 'milk' ? 'reinigingsmelk' : 'dagcreme'} />
            <ProductChoice variant={id === 'milk' ? 'gentle-cleansing-milk' : 'moisturising-day-cream-2'} />
            <section className="companion-choice" data-buy-panel id="combinatie" aria-labelledby="set-title">
              <div>
                <h2 id="set-title">Samen met Jelly Serum</h2>
                <strong>
                  <span className="sr-only">Setprijs </span>€{offer.total}
                </strong>
              </div>
              <p>
                {offer.quantity > 1 ? offer.quantity + ' × ' : ''}Jelly Serum
                {offer.selected.map((part) => ' + ' + PRODUCTS[part].name).join('')}
              </p>
              <p className="companion-delivery">Inclusief btw en bezorging in Nederland</p>
              <Link className="action" href={href}>
                {sales ? 'Bekijk je set' : 'Bekijk en bewaar de set'}
              </Link>
              {offer.extras !== extras && (
                <Link className="text-link" href={previous}>
                  {extras === 'none' ? 'Alleen het serum' : 'Terug naar je vorige keuze'}
                </Link>
              )}
            </section>
            <a className="text-link" href="#productvragen">Veelgestelde vragen</a>
            <div className="accordions product-details">
              <details id="ingredienten">
                <summary>
                  Welke ingrediënten zitten erin?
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
                  {copy.question}
                  <Plus size={19} />
                </summary>
                <p>{copy.answer}</p>
                <a href="#gebruik">Bekijk de volgorde</a>
              </details>
              <details>
                <summary>
                  Wat zit er precies in de set?
                  <Plus size={19} />
                </summary>
                <p>
                  Deze set bevat {offer.quantity === 1 ? 'één flacon' : offer.bottles} Jelly Serum van 30 ml
                  {offer.quantity > 1 ? ' per stuk' : ''}. {copy.pack}
                  {complete && ' ' + detail[other].pack}
                </p>
                <p>
                  De producent toont onze etiketten op de verpakking. De sfeerbeelden zijn gemaakt met AI.
                </p>
                {id === 'cream' && collectionPreview && item && (
                  <p>
                    <a href="#uitvoeringen">Vergelijk de flacons</a>
                  </p>
                )}
                <Link href="/retourbeleid">Bezorging en retourneren</Link>
              </details>
            </div>
          </div>
        </section>

        <section className="companion-method" id="gebruik" aria-labelledby="method-title">
          <figure>
            <Image
              src={copy.photos[1].src}
              alt={copy.photos[1].alt}
              fill
              sizes="(max-width:800px) 100vw, 50vw"
            />
          </figure>
          <div>
            <h2 id="method-title">{copy.methodTitle}</h2>
            <ol>
              {copy.method.map((step, i) => (
                <li key={step}>
                  <span aria-hidden="true">0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <Link href="/routine/ochtend" className="text-link">
              Bekijk de ochtendroutine
            </Link>
          </div>
        </section>

        {id === 'cream' && collectionPreview && item && (
          <CreamVariants
            photos={detail.cream.photos}
            variants={item.options
              .filter((option) => !option.incomplete)
              .map(({ id, label }) => {
                const inSet = id === 'moisturising-day-cream-2'
                return {
                  id,
                  label,
                  inSet,
                  image: inSet ? PRODUCTS.cream.image : designFile(item, id),
                }
              })}
          />
        )}

        <div className="companion-next" data-hide-sticky>
          <section id="de-producten">
            <Image
              src={alternative.image}
              alt=""
              width={206}
              height={264}
              sizes="(max-width:600px) 110px, 190px"
            />
            <div>
              <h2>{complete ? 'Ook in deze set' : copy.extraTitle}</h2>
              {complete ? (
                <p>
                  {alternative.name} van {alternative.ml} ml zit al in de set. Het setvoordeel van €
                  {ROUTINE_DISCOUNT} is verrekend.
                </p>
              ) : (
                <p>
                  {copy.extraText} Met dit product erbij kost je set €{addedCost} meer, inclusief €
                  {ROUTINE_DISCOUNT} setvoordeel.
                </p>
              )}
              <Link className="text-link" href={companionPath(other, pack, offer.extras)}>
                Bekijk de {alternative.name.toLocaleLowerCase('nl')}
              </Link>
            </div>
          </section>
          <ProductFaq slug={copy.slug} back="set-info" />
          <div className="accordions" id="keuzeadvies">
            {advice && (
              <details>
                <summary>
                  {advice.question}
                  <Plus size={19} />
                </summary>
                <p>
                  {advice.answer} {advice.tip}
                </p>
                {collectionPreview && advice.other && (
                  <>
                    <p>{advice.difference}</p>
                    <Link href={productUrl(advice.other)}>
                      Lees de gids over {advice.other.name.toLocaleLowerCase('nl')}
                    </Link>
                  </>
                )}
              </details>
            )}
            <details>
              <summary>
                Kan ik mijn keuze nog aanpassen?
                <Plus size={19} />
              </summary>
              <p>
                Je kunt het aantal serums wijzigen en zelf de reinigingsmelk en de dagcrème aan- of uitvinken.
                Je ziet meteen de nieuwe setprijs.
              </p>
              <Link href={href}>Pas mijn set aan</Link>
            </details>
            <Link className="text-link" href="/shop/gezicht">
              Alle gezichtsverzorging
            </Link>
          </div>
        </div>
      </main>
      <StickyBuy
        sales={sales}
        href="#set-info"
        via={copy.slug}
        bundle={{
          href,
          total: offer.total,
          count: offer.quantity + offer.selected.length,
        }}
      />
    </Frame>
  )
}
