import { AvailableOffer } from '@/components/ConsentAnalytics'
import { ingredientChoices } from '@/lib/collectie/ingredientkeuze'
import { PHASE_PRODUCTION_BUILD } from 'next/constants'
import { unstable_noStore as noStore } from 'next/cache'
import { pairs, pairFor } from '@/lib/collectie/duos'
import { DuoCard } from './DuoCard'
import Formaatkeuze from './Formaatkeuze'
import { sizeChoices } from '@/lib/collectie/formaten'
import duoStyle from './Duo.module.css'
import { shelves, selectionFor, formatComparison, type Selection } from '@/lib/collectie/themas'
import benefits from '@/lib/collectie/pluspunten.json'
import Vergelijk, { type ComparisonOption } from './Vergelijk'
import Uitvoeringen, { categoryChoices } from './Uitvoeringen'
import shelfStyle from './Themas.module.css'
import { unitPriceText } from '@/lib/eenheidsprijs'
import { storeDepartments, hasOffer } from '@/lib/collectie/store'
import { liveCatalog, type LiveCatalog } from '@/lib/live-catalog'
import { productData } from '@/lib/collectie/productdata'
import searchProfiles from '@/lib/collectie/zoekprofielen.json'
import { designFile } from '@/lib/collectie/beeld'
import { studioViews } from '@/lib/collectie/atelier'
import Link from 'next/link'
import { type ReactNode } from 'react'
import {
  type Product,
  type Group,
  type Routine,
  departments,
  groupUrl,
  productUrl,
  guideUrl,
  installed,
  catalogHighlights,
  onwardGuides,
  forGroup,
  readyChoices,
  products,
  bySlug,
  productLinks,
  primaryGuide,
  related,
  collectionPreview,
  groupItems,
} from '@/lib/collectie'
import { productSearchPage } from '@/lib/page-search'
import { guidance, productGuideMeta } from '@/lib/collectie/advies'
import { Kaartbeeld } from './Kaartbeeld'
import { Advice } from './Advice'
import { Frame } from '@/components/jelly/Frame'
import { Filter, VariantSelection } from './Controls'
import { fullLists } from '@/lib/collectie/inci'
import priceMap from '@/lib/collectie/keuzeprijzen.json'
import { ProductFaq, ProductMethod } from './ProductDetails'
import { productQuestions, questions } from '@/lib/collectie/productvragen'
import answerStyle from './Antwoorden.module.css'
import { detailLabel } from '@/lib/collectie/advies'
import './collectie.css'
import './advies.css'
import './etalage.css'

const root = 'https://mauyi.nl'
const title = (x: string) => x.replace(/</g, '\\u003c')
function Schema({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: title(JSON.stringify(data)) }} />
  )
}
function Crumbs({ trail }: { trail: string[][] }) {
  const parts = [['/', 'Home'], ['/shop', 'Shop'], ...trail]
  return (
    <>
      <Schema
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: parts.map(([path, name], i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name,
            item: root + path,
          })),
        }}
      />
      <nav className="mc-crumbs" aria-label="Kruimelpad">
        {parts.map(([path, name], i) =>
          i === parts.length - 1 ? (
            <span key={path} aria-current="page">
              {name}
            </span>
          ) : (
            <Link prefetch={false} href={path} key={path}>
              {name}
            </Link>
          ),
        )}
      </nav>
    </>
  )
}
function productTrail(p: Product, g: Group, shelf: Selection | undefined) {
  return [
    [groupUrl(g), g.name],
    ...(shelf ? [[shelf.path, shelf.label]] : []),
    [productUrl(p), p.name],
  ]
}

export function ProductPath({ item }: { item: string }) {
  const product = bySlug.get(item)
  const group = departments.find(g => g.slug === product?.group)
  if (!product || !group) return null
  return (
    <div className="product-path">
      <Crumbs trail={productTrail(product, group, selectionFor(product))} />
    </div>
  )
}

export function Mood({ group }: { group: Group }) {
  const i = group.photo
  return (
    <span
      aria-hidden="true"
      className={'mc-mood mood-' + i}
      style={{ backgroundPosition: (i % 3) * 50 + '% ' + (i >= 3 ? 100 : 0) + '%' }}
    />
  )
}
export function Categories({ home = false }: { home?: boolean }) {
  if (departments.length < 2) return null
  return (
    <section
      className={'mc-chooser' + (home ? ' mc-wrap home-cats' : '')}
      aria-label="Shop per categorie"
      data-hide-sticky
    >
      {home && (
        <div className="mc-section-head">
          <h2>Shop per categorie</h2>
          <Link href="/shop" className="text-link">
            Alles bekijken
          </Link>
        </div>
      )}
      <nav className="mc-rail" aria-label="Collecties">
        {departments.map((g) => (
          <Link key={g.slug} href={groupUrl(g)} prefetch={false}>
            <Mood group={g} />
            <span>{g.name}</span>
          </Link>
        ))}
        {!home && (
          <Link className="mc-rail-start" href="/routine">
            <strong>Routines</strong>
            <span>Stap voor stap</span>
          </Link>
        )}
      </nav>
      <Link href="/keuzehulp" className="mc-finder-link" prefetch={false}>
        <span>Wat past bij je?</span>
        <span>Vind je product in drie stappen</span>
        <span className="text-link">Start de keuzehulp</span>
      </Link>
    </section>
  )
}
const prices: Record<string, { price: number; size: string }> = priceMap

// Keep the card, its sort order and the default selection on the landing page together.
function cardVariant(p: Product) {
  const first = p.options.find(o => !o.incomplete && Object.hasOwn(prices, o.id))
  return {
    first: first ?? p.options.find(o => !o.incomplete),
    offer: first && prices[first.id],
  }
}

// Lowest-listed complete option, so home page totals follow the shop prices.
export const cardOffer = (p: Product) => {
  const { first, offer } = cardVariant(p)
  return first && offer ? { id: first.id, price: offer.price } : undefined
}

export function ProductCard({ item: p, leading = false, lead }: { item: Product; leading?: boolean; lead?: { title: string; text: string } }) {
  const live = installed[p.slug]
  const { first, offer } = cardVariant(p)
  const perUnit = offer && unitPriceText(offer.price, offer.size)
  const detail = offer?.size || detailLabel(p)
  const canChoose = p.options.filter(o => !o.incomplete && Object.hasOwn(prices, o.id)).length > 1
  return (
    <Kaartbeeld
      leading={leading}
      href={productUrl(p)}
      photo={live?.image ?? designFile(p, first?.id)}
      label={[p.name, first?.packSize || (first?.label === 'Standaard' ? first.size : first?.label)].filter(Boolean).join(' · ')}
    >
      <div className="mc-line-name">
        <strong>{lead?.title ?? p.name}</strong>
      </div>
      {lead && <span className="ma-lead">{lead.text}</span>}
      <small>{lead ? p.name + ' · ' + detail : detail}</small>
      <span className="mc-card-info">
        {offer && <span>€{offer.price}
          {perUnit && <small style={{ display: 'block', fontWeight: 400, fontSize: '0.83em', margin: '2px 0 0' }}>{perUnit}</small>}
        </span>}
        <span className="mc-look-inside">{!offer ? 'Bekijk de gids' : canChoose ? 'Kies uitvoering' : 'Bekijk product'}</span>
      </span>
    </Kaartbeeld>
  )
}
function Cards({ title, items }: { title: string; items: Product[] }) {
  if (!items.length) return null
  return (
    <section className="mc-block">
      <h2>{title}</h2>
      <div className="mc-grid">
        {items.map((p) => (
          <ProductCard item={p} key={p.slug} />
        ))}
      </div>
    </section>
  )
}
export function Guides({ guides, title = 'Kies je routine' }: { guides: Routine[]; title?: string }) {
  if (!guides.length) return null
  return (
    <section className="mc-block">
      <h2>{title}</h2>
      <div className="mc-guides">
        {guides.map((g) => (
          <Link key={g.slug} href={guideUrl(g)} prefetch={false}>
            <span>{g.title}</span>
            <span className="text-link">Bekijk stappen</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
export function MoreCare({ item }: { item: string }) {
  const p = bySlug.get(item)
  if (!p || !collectionPreview) return null
  return (
    <div className="mc-wrap mc-more" data-hide-sticky>
      <Advice item={p} />
      <ThemaLinks items={shelves.filter(s => s.items.includes(p))} name="Vergelijk producten" />
      <Link className="text-link" href="/shop/gezicht">
        Alle gezichtsverzorging
      </Link>
    </div>
  )
}
function Page({ children, offer }: { children: ReactNode; offer?: boolean }) {
  return (
    <Frame>
      <main className="mc-wrap mc-page" data-ma-offer={offer ? 'available' : undefined}>{children}</main>
    </Frame>
  )
}
export function AllCollections() {
  const byDept = storeDepartments.map(groupItems)
  const leading = [
    'vitamine-c-serum',
    'krullenshampoo',
    'foundation-peptiden',
    'omega-lichaamsolie',
    'nachtcreme-zonder-parfum',
    'geurkaars-sojawas',
    'mini-keratine-shampoo',
    'concealer',
    'reinigingsmelk',
    'hand-en-bodywash',
    'krullenmist',
    'peptidenserum',
  ]
  const all = productLinks([
    ...leading,
    ...Array.from({ length: Math.max(...byDept.map((x) => x.length)) }, (_, i) =>
      byDept.flatMap((items) => (items[i] ? [items[i].slug] : [])),
    ).flat(),
  ]).filter(hasOffer)
  return (
    <Page>
      <Crumbs trail={[]} />
      <div className="mc-shop-title">
        <h1>Shop de collectie</h1>
        {collectionPreview && (
          <Link className="action" href="/keuzehulp">
            Help me kiezen
          </Link>
        )}
      </div>
      {collectionPreview && (
        <nav className="mc-depts" aria-label="Alle categorieën">
          {storeDepartments.map((g) => (
            <Link key={g.slug} href={groupUrl(g)} prefetch={false}>
              <Mood group={g} />
              <span>{g.name}</span>
            </Link>
          ))}
        </nav>
      )}
      <Schema data={{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': root + '/shop#pagina',
        url: root + '/shop',
        isPartOf: { '@id': root + '/#website' },
        inLanguage: 'nl-NL',
        name: 'Shop de collectie',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: storeDepartments.map((group, i) => ({
            '@type': 'ListItem', position: i + 1, name: group.title, url: root + groupUrl(group),
          })),
        },
      }} />
      <ThemaLinks items={shelves.filter(s => ['serums','gezichtscremes','reiniging','shampoo','conditioners','bodycreme-en-olie','zonder-parfum','teint','krullen'].includes(s.slug))} name="Kies een productsoort" />
      {collectionPreview && <Link href="/routine/duos" className={'text-link ' + shelfStyle.formatLink} prefetch={false}>Twee stappen combineren? Bekijk de duo’s</Link>}
      <h2 className="sr-only">Alle producten</h2>
      <div id="producten" className="ma-start" />
      <Filter
        rows={all.map((p) => ({
          ...productSearchPage(p),
          cardPrice: cardVariant(p).offer?.price,
          section: departments.find((g) => g.slug === p.group)!.name,
        }))}
        all
      >
        {all.map((p, index) => (
          <ProductCard key={p.slug} item={p} leading={index < 2} />
        ))}
      </Filter>
      <Guides guides={catalogHighlights} title="Hulp bij het kiezen" />
    </Page>
  )
}
function GroupLinks({ except }: { except: string }) {
  if (departments.length < 2) return null
  return (
    <nav className="mc-cross" aria-label="Andere categorieën">
      {departments
        .filter((g) => g.slug !== except)
        .map((g) => (
          <Link key={g.slug} href={groupUrl(g)} prefetch={false}>
            {g.name}
          </Link>
        ))}
    </nav>
  )
}
const features: Record<string, string[]> = benefits

function optionsFor(page: Selection, sales: LiveCatalog): ComparisonOption[] {
  if (!sales.ok) return []
  const byItem = page.items.map(p => p.options.flatMap(o => {
    if (o.incomplete || !Object.hasOwn(prices, o.id)) return []
    const { size, price } = prices[o.id]
    if (sales.prices[o.id] !== price || sales.preview[o.id]?.size !== size) return []
    const photo = studioViews(designFile(p, o.id), p.name)[0]?.src
    if (!photo) return []
    const multi = p.options.filter(o => !o.incomplete).length > 1
    return [{
      key: o.id,
      product: p.slug,
      label: p.name + (multi ? ' · ' + o.label : ''),
      size, amount: price, photo,
      href: productUrl(p) + (multi ? '?variant=' + encodeURIComponent(o.id) : ''),
      points: (features[p.slug] ?? []).slice(0, 3),
    }]
  }))
  return [...byItem.flatMap(rows => rows.slice(0, 1)), ...byItem.flatMap(rows => rows.slice(1))]
}

export function ThemaLinks({ items, name }: { items: Selection[]; name: string }) {
  if (!items.length) return null
  return (
    <nav className={shelfStyle.tabs} aria-label={name}>
      {items.map(s => <Link key={s.path} href={s.path} prefetch={false}>{s.label}</Link>)}
    </nav>
  )
}

function CatalogueSchema({ path, name, description, list }: {
  path: string; name: string; description: string; list: Product[]
}) {
  if (!list.length) return null
  const url = root + path
  return (
    <Schema data={{
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': url + '#pagina',
      name, description, url,
      inLanguage: 'nl-NL',
      isPartOf: {
        '@type': 'CollectionPage',
        '@id': root + path.slice(0, path.lastIndexOf('/')) + '#pagina',
        url: root + path.slice(0, path.lastIndexOf('/')),
      },
      mainEntity: {
        '@type': 'ItemList', '@id': url + '#producten', name, numberOfItems: list.length,
        itemListElement: list.map((p, i) => ({
          '@type': 'ListItem', position: i + 1, name: p.name, url: root + productUrl(p),
        })),
      },
    }} />
  )
}

function SharedProducts({ page }: { page: Selection }) {
  // A format link into another comparison already lets the visitor reach that page.
  const linked = new Set(page.links.map(([href]) => href.split(/[?#]/)[0]))
  const matches = shelves.flatMap(other => {
    if (other.path === page.path || linked.has(other.path)) return []
    const common = page.items.filter(item => other.items.includes(item))
    return common.length ? [{ other, common }] : []
  })
  if (!matches.length) return null
  return (
    <nav className={shelfStyle.shared} aria-labelledby="meer-vergelijkingen">
      <h2 id="meer-vergelijkingen">Verder vergelijken</h2>
      <ul>
        {matches.map(({ other, common }) => (
          <li key={other.path}>
            <Link href={other.path} prefetch={false}>
              <span>{other.heading}</span>
              <small>{common[0].name}</small>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export async function SelectionPage({ page }: { page: Selection }) {
  const g = page.parent
  const stock = await liveCatalog()
  const rows = optionsFor(page, stock)
  const routine = pairs.find(d => d.compare === page.path ||
    (d.slug === 'hyaluronzuur' && page.slug === 'toners') ||
    (d.slug === 'avond' && page.slug === 'gezichtscremes'))
  const duo = routine && pairFor(routine, stock)
  const originalPair = page.items.slice(0, 2).every((p, index) =>
    p.options.some(o => o.id === rows[index]?.key),
  )
  return (
    <Page>
      <Crumbs trail={[[groupUrl(g), g.name], [page.path, page.label]]} />
      <CatalogueSchema path={page.path} name={page.heading} description={page.intro} list={page.items} />
      <header className={shelfStyle.header}>
        <h1>{page.heading}</h1>
        <p>{page.intro}</p>
      </header>
      <Vergelijk title={originalPair ? page.compare : page.heading + ' vergelijken'} rows={rows} sizes={page.sizes} />
      <section aria-label={page.heading} className="mc-grid">
        {page.items.map((p, index) => <ProductCard key={p.slug} item={p} leading={index < 2} />)}
      </section>
      {duo && <div className={duoStyle.solo}><DuoCard duo={duo} compact /></div>}
      <section className={shelfStyle.faq} aria-labelledby="vragen">
        <h2 id="vragen">Hulp bij je keuze</h2>
        <div>
          {page.questions.map(([q,a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
          <nav className={shelfStyle.related} aria-label="Verder kijken">
            {page.links.map(([href,label]) => <Link key={href} href={href} prefetch={false} className="text-link">{label}</Link>)}
          </nav>
        </div>
      </section>
      <SharedProducts page={page} />
      <Link href={groupUrl(g)} className="text-link">Alle {g.title.toLocaleLowerCase('nl-NL')}</Link>
    </Page>
  )
}

const categoryQuestions: Record<string, string[]> = {
  gezicht: ['micellair-water', 'gezichtsmist-prebiotica', 'kleimasker'],
  haar: ['shampoo-gevoelige-hoofdhuid', 'rozemarijn-haarolie', 'haarspray'],
  lichaam: ['handcreme', 'deodorant-roller', 'baby-wasschuim'],
  'make-up': ['foundation-peptiden', 'concealer', 'matte-lippenstift'],
  minis: ['mini-olie-naar-melk', 'mini-keratine-conditioner', 'mini-glow-serum'],
}

function CategoryAnswers({ group, items }: { group: Group; items: Product[] }) {
  const links = (categoryQuestions[group.slug] ?? []).flatMap(slug => {
    const product = items.find(p => p.slug === slug)
    const question = product && questions(product)[0]
    return product && question ? [{ product, question }] : []
  })
  if (!links.length) return null
  return (
    <section className={answerStyle.block} aria-labelledby="vragen-over-producten">
      <h2 id="vragen-over-producten">Vragen over {group.name.toLowerCase()}</h2>
      <ul>
        {links.map(({ product, question }) => (
          <li key={product.slug}>
            <a href={productUrl(product) + '#' + question.id}>
              <span>{product.name}</span>{question.name}
            </a>
          </li>
        ))}
      </ul>
      <a className="text-link" href="/faq#zoeken">Zoek in alle vragen</a>
    </section>
  )
}

export async function Category({ group: g }: { group: Group }) {
  const guides = groupItems(g)
  const products = guides.filter(hasOffer)
  const list = products.length ? products : guides
  const editorial = forGroup(g)
  const topics = shelves.filter(s => s.group === g.slug)
  const choices = await categoryChoices(g.slug, products)
  const sizes = g.slug === 'minis' ? sizeChoices(products, await liveCatalog()) : []
  return (
    <Page>
      <Crumbs trail={[[groupUrl(g), g.name]]} />
      <div className="mc-heading">
        <h1>{g.title}</h1>
        <p>{g.intro}</p>
      </div>
      {editorial.length > 0 && (
        <nav aria-label="Kies met hulp" className="mc-quick">
          {collectionPreview && (
            <Link className="text-link mc-guide-first" href={'/keuzehulp#' + g.slug}>
              Help me kiezen
            </Link>
          )}
          {sizes.length > 0 && <a className="text-link" href="#mini-of-groot">Mini of groot?</a>}
          {choices && <a className="text-link" href="#uitvoeringen-blok">{choices.anchor}</a>}
          {editorial.slice(0, 2).map((x) => (
            <Link className="text-link" key={x.slug} href={guideUrl(x)}>
              {x.title}
            </Link>
          ))}
          {(topics.length > 0 || editorial.length > 2) && (
            <a className="text-link" href="#keuzehulpen">
              {topics.length ? 'Producten vergelijken' : 'Alle ' + editorial.length + ' keuzehulpen'}
            </a>
          )}
        </nav>
      )}
      <CatalogueSchema path={groupUrl(g)} name={g.title} description={g.intro} list={list} />
      <Filter
        rows={list.map((p) => ({
          ...productSearchPage(p),
          cardPrice: cardVariant(p).offer?.price,
          section: p.section,
        }))}
      >
        {list.map((p, index) => (
          <ProductCard key={p.slug} item={p} leading={index < 2} />
        ))}
      </Filter>
      {sizes.length > 0 && <Formaatkeuze items={sizes} />}
      {choices && <Uitvoeringen data={choices} />}
      <div id="keuzehulpen">
        {topics.length > 0 && (
          <section className={shelfStyle.overview}>
            <h2>Producten vergelijken</h2>
            <ThemaLinks items={topics} name={'Vergelijk ' + g.title.toLowerCase()} />
          </section>
        )}
        <Guides guides={editorial} title="Hulp bij het kiezen" />
        <CategoryAnswers group={g} items={products} />
      </div>
      <GroupLinks except={g.slug} />
    </Page>
  )
}
export async function FamilyPage({ product: p, requested }: { product: Product; requested?: string }) {
  const g = departments.find((z) => z.slug === p.group)!
  const guide = primaryGuide(p)
  const advice = guidance(p)
  const meta = productGuideMeta(p)
  const shelf = selectionFor(p)
  const formats = formatComparison(p)
  const { initialId, schema } = productData(p, await liveCatalog(), requested)
  // Never bake a missing Woo offer into the first public response after a deploy.
  // Leave this path for request-time rendering. Only a verified Woo snapshot
  // can supply its price and availability. Guides without offers stay static.
  if (!schema && hasOffer(p) && process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD) noStore()
  const mainPhoto = designFile(p, initialId)
  return (
    <Page offer={!!schema}>
      {schema && <AvailableOffer />}
      <Crumbs trail={productTrail(p, g, shelf)} />
      {schema && <Schema data={schema} />}
      <Schema
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': root + productUrl(p) + '#pagina',
          url: root + productUrl(p),
          image: root + (studioViews(mainPhoto, p.name)[0]?.src ?? mainPhoto),
          name: p.name,
          description: meta.description,
          inLanguage: 'nl-NL',
          ...(schema ? { mainEntity: { '@id': schema['@id'] } } : {
            about: {
              '@type': 'Thing',
              '@id': root + productUrl(p) + '#product',
              url: root + productUrl(p),
              description: p.intro,
              image: root + (studioViews(mainPhoto, p.name)[0]?.src ?? mainPhoto),
              name: p.name,
              alternateName: searchProfiles[p.slug as keyof typeof searchProfiles]?.term,
            },
          }),
          hasPart: [
            ...(advice ? [{
              '@type': 'WebPageElement',
              '@id': root + productUrl(p) + '#keuzeadvies',
              name: advice.question,
              text: advice.answer,
            }] : []),
            productQuestions(p),
          ],
          isPartOf: {
            '@type': 'CollectionPage',
            '@id': root + (shelf?.path ?? groupUrl(g)) + '#pagina',
            name: shelf?.heading ?? g.title,
            url: root + (shelf?.path ?? groupUrl(g)),
          },
          relatedLink: [
            ...(guide ? [root + guideUrl(guide)] : []),
            ...(advice?.other ? [root + productUrl(advice.other)] : []),
          ],
        }}
      />
      <VariantSelection
        ingredientLinks={ingredientChoices
          .filter(({ items }) => items.some(item => item.href === productUrl(p) + '#ingredienten'))
          .map(({ id, question }) => ({ href: '/ingredients#' + id, question }))}
        key={initialId}
        initialId={initialId}
        items={readyChoices(p).map((v) => ({ ...v, picture: designFile(p, v.id), full: fullLists(v) }))}
        name={p.name}
        path={productUrl(p)}
        group={p.group}
        introduction={p.intro}
        sectionUrl={shelf?.path ?? groupUrl(g) + '?soort=' + encodeURIComponent(p.section)}
        sectionName={shelf?.label ?? p.section}
      />
      {formats && (
        <Link className={'text-link ' + shelfStyle.formatLink} href={formats} prefetch={false}>
          Vergelijk de mini met het gewone formaat
        </Link>
      )}
      <ProductMethod item={p} />
      <Advice item={p} />
      <ProductFaq slug={p.slug} />
      <ThemaLinks items={shelves.filter(s => s !== shelf && s.items.includes(p))} name="Ook te vergelijken in" />
      <Cards
        items={related(p).filter((x) => x !== advice?.other)}
        title={
          p.group === 'minis'
            ? 'Meer uit dezelfde lijn'
            : p.group === 'sets' && p.options.some((o) => o.parts)
              ? 'Andere sets'
              : p.section === 'Baby'
                ? 'Meer uit de babylijn'
                : p.section === 'Hoofdhuid'
                  ? 'Vergelijk ook'
                  : 'Past erbij'
        }
      />
      <Link href={'/keuzehulp#' + g.slug} prefetch={false} className="mc-finder-link">
        <span>Verder kijken?</span>
        <span>{g.title}</span>
        <span className="text-link">Help me kiezen</span>
      </Link>
      <GroupLinks except={g.slug} />
    </Page>
  )
}
export function RoutinePage({ guide }: { guide: Routine }) {
  const g = departments.find((z) => z.slug === guide.group)!
  const isMorning = guide.slug === 'ochtend'
  const first = productLinks(guide.steps.map((s) => s.product))
  const alt = products.filter((p) => p.guide === guide.slug && !first.includes(p))
    .sort((a, b) => Number(hasOffer(b)) - Number(hasOffer(a)) || a.name.localeCompare(b.name, 'nl'))
  const next = onwardGuides(guide)
  return (
    <Page>
      <Crumbs
        trail={[
          [groupUrl(g), g.name],
          [guideUrl(guide), guide.title],
        ]}
      />
      <Schema
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.title,
          description: guide.lead,
          inLanguage: 'nl-NL',
          mainEntityOfPage: root + guideUrl(guide),
          author: { '@type': 'Organization', name: 'MAUYI', url: root },
          about: { '@type': 'Thing', name: guide.query },
          mentions: first.map((p) => ({ '@type': 'Thing', name: p.name, url: root + productUrl(p) })),
        }}
      />
      <div className="mc-editorial">
        <Mood group={g} />
        <article>
          <h1>{guide.title}</h1>
          <h2>{guide.query}</h2>
          <p>{guide.lead}</p>
          <ol>
            {guide.steps.map((step) => {
              const item = bySlug.get(step.product)
              return (
                <li key={step.product}>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                  {item && (
                    <Link className="text-link" href={productUrl(item)}>
                      {item.name}
                    </Link>
                  )}
                </li>
              )
            })}
          </ol>
          {guide.slug === 'lichaam' ? (
            <>
              <Link className="action" href="/shop/lichaam/bodycreme-en-olie#vergelijken">
                Vergelijk per 100 ml
              </Link>
              <p><Link className="text-link" href="/journal/huidbarriere-herstellen#vraag-barriere-douche">
                Waarom trekt mijn huid na het douchen?
              </Link></p>
            </>
          ) : (
            <Link href={isMorning ? '#ochtendset' : groupUrl(g)} className="action">
              {isMorning ? 'Kies je producten' : 'Bekijk ' + g.name.toLowerCase()}
            </Link>
          )}
          {guide.slug === 'toilettas' && (
            <p><Link className="text-link" href="/shop/minis#mini-of-groot" prefetch={false}>Wat kost een mini naast het grote formaat?</Link></p>
          )}
          {guide.slug === 'cadeau' && (
            <p><Link className="text-link" href="/shop?tot=35#producten" prefetch={false}>Bekijk losse cadeaus tot en met €35</Link></p>
          )}
        </article>
      </div>
      <div id={isMorning ? 'ochtendset' : undefined}>
        <Cards title={isMorning ? 'Kies per stap' : 'Uit deze gids'} items={first} />
      </div>
      {alt.length > 0 && (
        <section className="mc-block mc-compare">
          <h2>Vergelijk ook</h2>
          <div>
            {alt.map((p) => (
              <Link key={p.slug} href={productUrl(p)} prefetch={false}>
                {p.name}
              </Link>
            ))}
          </div>
        </section>
      )}
      <Guides title="Verder lezen" guides={next} />
    </Page>
  )
}
