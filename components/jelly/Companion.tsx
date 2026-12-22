import { AvailableOffer } from '@/components/ConsentAnalytics'
import { unitPriceText } from '@/lib/eenheidsprijs'
import { ProductPath } from '@/components/collectie/Collection'
import { ProductFaq } from '@/components/collectie/ProductDetails'
import ProductChoice from '@/components/collectie/ProductChoice'
import Pluspunten from '@/components/collectie/Pluspunten'
import Link from 'next/link'
import Image from 'next/image'
import {
  PRODUCTS,
  companionPath,
  readSelection,
  selectionPath,
  type Companion,
} from '@/lib/jelly'
import { companionInci } from '@/lib/companion-inci'
import { liveCatalog } from '@/lib/live-catalog'
import { productData } from '@/lib/collectie/productdata'
import { SITE_URL, pageMetadata } from '@/lib/site-metadata'
import { bySlug, collectionPreview, productUrl } from '@/lib/collectie'
import { designFile } from '@/lib/collectie/beeld'
import { guidance, packPreview } from '@/lib/collectie/advies'
import priceMap from '@/lib/collectie/keuzeprijzen.json'
import { studioViews } from '@/lib/collectie/atelier'
import { campaignViews } from '@/lib/collectie/campaign'
import { Plus } from '@/components/mauyi/icons'
import { Frame } from './Frame'
import CreamVariants, { type Bottle } from './CreamVariants'
import ProductGallery, { ProductTargets } from './ProductGallery'
import './companion.css'

const detail = {
  milk: {
    slug: 'reinigingsmelk',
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
    extraTitle: 'Na het reinigen',
    extraText:
      'Spoel de melk af en dep je gezicht droog. Gebruik je in de ochtend een crème? Vergelijk de flacons van onze dagcrème met hyaluronzuur.',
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
    extraTitle: 'Vóór je dagcrème',
    extraText:
      'Reinigingsmelk masseer je met je vingertoppen over je gezicht. Spoel af en dep droog voordat je de dagcrème aanbrengt.',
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
  searchParams: { set?: string | string[]; extra?: string | string[]; variant?: string | string[] }
}

const classic = 'moisturising-day-cream-2'
const prices: Record<string, { price: number }> = priceMap

// Only a priced bottle with its own checked supplier photos belongs in the picker.
function bottles(): Bottle[] {
  const cream = bySlug.get('dagcreme')
  if (!cream) return []
  return cream.options.flatMap((option) => {
    const { id, size } = option
    const price = prices[id]?.price
    if (option.incomplete || !price) return []
    const image = designFile(cream, id)
    const pump = id === 'moisturising-day-cream' ? 'Zwarte pomp' : 'Witte pomp'
    const photos = studioViews(image, 'MAUYI Dagcrème · ' + size + ' · ' + pump)
      .map(({ src, title, alt }) => ({ src, label: title, alt }))
    if (!photos.length) return []
    return [{ id, size, pump, price, image, photos }]
  })
}

function configuration(id: Companion, values: CompanionProps['searchParams']) {
  const { pack, extras } = readSelection(values.set, values.extra)
  const variants = id === 'cream' ? bottles() : []
  const selected = variants.find((variant) => variant.id === values.variant)
    ?? variants.find((variant) => variant.id === classic)
    ?? variants[0]
  const product = PRODUCTS[id]
  const url = new URL(companionPath(id, pack, extras), SITE_URL)
  if (selected && (selected.id !== classic || selected.id === values.variant)) {
    url.searchParams.set('variant', selected.id)
  }
  return {
    pack,
    extras,
    variants,
    selected,
    url: url.href,
    description: selected ? selected.size + ' · ' + selected.pump : product.ml + ' ml',
    photo: selected?.photos[0].src ?? detail[id].photos[0].src,
    price: selected?.price ?? product.price,
  }
}

export function companionMetadata(id: Companion, { searchParams }: CompanionProps) {
  const copy = detail[id]
  const { url, photo, description, price, selected } = configuration(id, searchParams)
  const item = bySlug.get(copy.slug)
  const pack = item && packPreview(item, selected?.id)
  const meta = pageMetadata(
    PRODUCTS[id].path,
    copy.title + ' · ' + description,
    copy.intro + ' ' + description + ' voor €' + price + ' incl. bezorging in Nederland.',
    pack?.src ?? photo,
    pack?.alt,
  )
  return { ...meta, openGraph: { ...meta.openGraph, url } }
}

export default async function CompanionPage({ id, searchParams }: { id: Companion } & CompanionProps) {
  const { pack, extras, variants, selected, description, price } = configuration(id, searchParams)
  const other = id === 'milk' ? 'cream' : 'milk'
  const copy = detail[id]
  const product = PRODUCTS[id]
  const alternative = PRODUCTS[other]
  const previous = pack !== 'single' || extras !== 'none' ? selectionPath(pack, extras, copy.slug) : null
  const listings = await liveCatalog()
  const item = bySlug.get(copy.slug)
  const advice = item && guidance(item)
  const model = selected && selected.id !== classic ? campaignViews(selected.image, product.name)[1] : undefined
  const methodPhoto = model ?? copy.photos[1]
  // The standalone bottle is sold independently of the optional Jelly routine.
  const schema = item ? productData(item, listings, selected?.id).schema : null
  const details = (
    <>
      <a className="text-link" href="#productvragen">Veelgestelde vragen</a>
      <div className="accordions product-details">
        <details id="ingredienten">
          <summary>
            Welke ingrediënten zitten erin?
            <Plus size={19} />
          </summary>
          <p>{copy.formula}</p>
          <p lang="en" className="companion-inci">{companionInci[id]}.</p>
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
            Welke verpakking ontvang ik?
            <Plus size={19} />
          </summary>
          <p>{id === 'cream' && selected
            ? 'Dagcrème van ' + selected.size + ' met ' + selected.pump.toLocaleLowerCase('nl') + ' en een wit MAUYI-etiket.'
            : copy.pack}</p>
          <p>De producent toont onze etiketten op de verpakking. De sfeerbeelden zijn gemaakt met AI.</p>
          {selected && <a href="#uitvoeringen">Vergelijk de flacons</a>}
          <Link href="/retourbeleid">Bezorging en retourneren</Link>
        </details>
      </div>
      <a className="text-link" href="#combinatie">Wat past hierbij?</a>
    </>
  )
  return (
    <Frame>
      <main className={'companion-page companion-' + id} data-ma-offer={schema ? 'available' : undefined}>
        {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />}
        <ProductPath item={copy.slug} />
        {schema && <AvailableOffer />}
        <section className="product-view" aria-labelledby="companion-title">
          <ProductTargets />
          {selected ? (
            <CreamVariants
              variants={variants}
              initialId={selected.id}
              intro={copy.intro}
              benefits={<Pluspunten slug={copy.slug} />}
            >
              {details}
            </CreamVariants>
          ) : (
            <>
              <ProductGallery
                photos={[...copy.photos]}
                campaign={{ photo: '/ontwerpen/' + copy.slug + '.webp', product: 'MAUYI ' + product.name }}
              />
              <div className="companion-info" id="set-info">
                <div className="companion-heading">
                  <h1 id="companion-title">{product.name}<span>{description}</span></h1>
                  <strong>€{price}</strong>
                </div>
                <small>{unitPriceText(price, description)}</small>
                <p className="companion-lead">{copy.intro} Bevat parfum.</p>
                <ProductChoice variant={id === 'milk' ? 'gentle-cleansing-milk' : classic} />
                <Pluspunten slug={copy.slug} />
                {details}
              </div>
            </>
          )}
        </section>

        <section className="companion-method" id="gebruik" aria-labelledby="method-title">
          <figure>
            <Image
              src={methodPhoto.src}
              alt={methodPhoto.alt}
              unoptimized={methodPhoto.src.startsWith('/kassa/')}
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

        <section className="companion-choice" id="combinatie" aria-labelledby="compare-title">
          <div className="companion-set-copy">
            <h2 id="compare-title">{id === 'milk' ? 'Liever olie of melk?' : 'Licht of juist rijk?'}</h2>
            <p>
              {id === 'milk'
                ? 'Vergelijk hoe je een melk, olie of schuim verdeelt en weer afspoelt.'
                : 'Vergelijk textuur, parfum en verpakking voordat je een crème kiest.'}
            </p>
          </div>
          <div className="companion-set-action">
            <Link className="action" href={id === 'milk' ? '/shop/gezicht/reiniging' : '/shop/gezicht/gezichtscremes'}>
              {id === 'milk' ? 'Vergelijk reinigers' : 'Vergelijk crèmes'}
            </Link>
            {previous && <Link className="text-link" href={previous}>Terug naar je gekozen set</Link>}
          </div>
        </section>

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
              <h2>{copy.extraTitle}</h2>
              <p>{copy.extraText}</p>
              <Link className="text-link" href={companionPath(other, pack, extras)}>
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
            <Link className="text-link" href="/shop/gezicht">
              Alle gezichtsverzorging
            </Link>
          </div>
        </div>
      </main>
    </Frame>
  )
}
