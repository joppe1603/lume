import { unitPriceText } from '@/lib/eenheidsprijs'
import { storeDepartments, hasOffer } from '@/lib/collectie/store'
import { liveCatalog } from '@/lib/live-catalog'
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
import { BuildRoutine, Filter, VariantSelection } from './Controls'
import { jellyStatus } from '@/lib/jelly-service'
import priceMap from '@/lib/collectie/keuzeprijzen.json'
import { ProductFaq, ProductMethod, questions } from './ProductDetails'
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
            <Link href={path} key={path}>
              {name}
            </Link>
          ),
        )}
      </nav>
    </>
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
          <Link className="mc-rail-start" href="#ochtendset">
            <strong>Jouw ochtendset</strong>
            <span>Zelf samenstellen</span>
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
export function ProductCard({ item: p }: { item: Product }) {
  const live = installed[p.slug]
  const first = p.options.find((option) => !option.incomplete && Object.hasOwn(priceMap, option.id)) ?? p.options.find((option) => !option.incomplete)
  const prices: Record<string, { price: number; size: string }> = priceMap
  const plans = p.options.filter(o => !o.incomplete).map(o => prices[o.id]).filter(Boolean)
  const amounts = plans.map(o => o.price)
  const lowest = Math.min(...amounts)
  const comparable = new Set(plans.filter(o => o.price === lowest).map(o => unitPriceText(o.price, o.size)))
  const perUnit = comparable.size === 1 ? Array.from(comparable)[0] : ''
  const detail = detailLabel(p)
  return (
    <Kaartbeeld
      href={productUrl(p)}
      photo={live?.image ?? designFile(p, first?.id)}
      label={[p.name, first?.label === 'Standaard' ? first.size : first?.label].filter(Boolean).join(' · ')}
    >
      <div className="mc-line-name">
        <strong>{p.name}</strong>
      </div>
      <small>{first && priceMap[first.id as keyof typeof priceMap]?.size?.startsWith('5 ×') ? priceMap[first.id as keyof typeof priceMap].size : detail}</small>
      <span className="mc-card-info">
        {amounts.length > 0 && <span>{new Set(amounts).size > 1 ? 'Vanaf ' : ''}€{lowest}
          {perUnit && <small style={{ display: 'block', fontWeight: 400, fontSize: '0.83em', margin: '2px 0 0' }}>{perUnit}</small>}
        </span>}
        <span className="mc-look-inside">{p.options.length > 1 ? 'Kies uitvoering' : 'Bekijk product'}</span>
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
      <Link className="text-link" href="/shop/gezicht">
        Alle gezichtsverzorging
      </Link>
    </div>
  )
}
function Page({ children }: { children: ReactNode }) {
  return (
    <Frame>
      <main className="mc-wrap mc-page">{children}</main>
    </Frame>
  )
}
export async function AllCollections() {
  const { sales, offers } = await jellyStatus()
  const byDept = storeDepartments.map(groupItems)
  const leading = [
    'reinigingsmelk',
    'krullenshampoo',
    'dagcreme',
    'hand-en-bodywash',
    'jelly-serum',
    'foundation-peptiden',
    'krullen-set',
    'geurkaars-sojawas',
    'mini-keratine-shampoo',
    'peptidenserum',
    'krullenmist',
    'lichaamsserum',
  ]
  const all = productLinks([
    ...(sales ? ['jelly-serum', 'reinigingsmelk', 'dagcreme'] : []),
    ...leading,
    ...Array.from({ length: Math.max(...byDept.map((x) => x.length)) }, (_, i) =>
      byDept.flatMap((items) => (items[i] ? [items[i].slug] : [])),
    ).flat(),
  ]).filter(hasOffer)
  return (
    <Page>
      <Crumbs trail={[]} />
      <div className="mc-shop-title">
        <h1>De collectie</h1>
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
        url: root + '/shop',
        inLanguage: 'nl-NL',
        name: 'De collectie',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: storeDepartments.map((group, i) => ({
            '@type': 'ListItem', position: i + 1, name: group.title, url: root + groupUrl(group),
          })),
        },
      }} />
      <h2 className="sr-only">Alle producten</h2>
      <Filter
        rows={all.map((p) => ({
          ...productSearchPage(p),
          section: departments.find((g) => g.slug === p.group)!.name,
        }))}
        all
      >
        {all.map((p) => (
          <ProductCard key={p.slug} item={p} />
        ))}
      </Filter>
      <BuildRoutine sales={sales} offers={offers} />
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
export function Category({ group: g }: { group: Group }) {
  const guides = groupItems(g)
  const products = guides.filter(hasOffer)
  const list = products.length ? products : guides
  const editorial = forGroup(g)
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
          {editorial.slice(0, 2).map((x) => (
            <Link className="text-link" key={x.slug} href={guideUrl(x)}>
              {x.title}
            </Link>
          ))}
          {editorial.length > 2 && (
            <a className="text-link" href="#keuzehulpen">
              Alle {editorial.length} keuzehulpen
            </a>
          )}
        </nav>
      )}
      {list.length > 0 && (
        <Schema
          data={{
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: g.title,
            itemListElement: list.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.name,
              url: root + productUrl(p),
            })),
          }}
        />
      )}
      <Filter
        rows={list.map((p) => ({
          ...productSearchPage(p),
          section: p.section,
        }))}
      >
        {list.map((p) => (
          <ProductCard key={p.slug} item={p} />
        ))}
      </Filter>
      <div id="keuzehulpen">
        <Guides guides={editorial} title="Hulp bij het kiezen" />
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
  const { initialId, schema } = productData(p, await liveCatalog(), requested)
  const mainPhoto = designFile(p, initialId)
  return (
    <Page>
      <Crumbs
        trail={[
          [groupUrl(g), g.name],
          [productUrl(p), p.name],
        ]}
      />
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
            {
              '@type': 'WebPageElement',
              '@id': root + productUrl(p) + '#productvragen',
              name: 'Veelgestelde vragen over ' + p.name,
              hasPart: questions(p).map(([name, text]) => ({
                '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
              })),
            },
          ],
          isPartOf: { '@type': 'CollectionPage', name: g.title, url: root + groupUrl(g) },
          relatedLink: [
            ...(guide ? [root + guideUrl(guide)] : []),
            ...(advice?.other ? [root + productUrl(advice.other)] : []),
          ],
        }}
      />
      <VariantSelection
        key={initialId}
        initialId={initialId}
        items={readyChoices(p).map((v) => ({ ...v, picture: designFile(p, v.id) }))}
        name={p.name}
        path={productUrl(p)}
        group={p.group}
        introduction={p.intro}
        sectionUrl={groupUrl(g) + '?soort=' + encodeURIComponent(p.section)}
        sectionName={p.section}
      />
      <ProductMethod item={p} />
      <Advice item={p} />
      <ProductFaq slug={p.slug} />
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
export async function RoutinePage({ guide }: { guide: Routine }) {
  const g = departments.find((z) => z.slug === guide.group)!
  const isMorning = guide.slug === 'ochtend'
  const availability = isMorning ? await jellyStatus() : null
  const first = productLinks(guide.steps.map((s) => s.product))
  const alt = products.filter((p) => p.guide === guide.slug && !first.includes(p))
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
          <Link href={isMorning ? '#ochtendset' : groupUrl(g)} className="action">
            {isMorning ? 'Kies je producten' : 'Bekijk ' + g.name.toLowerCase()}
          </Link>
        </article>
      </div>
      {isMorning && availability ? (
        <BuildRoutine sales={availability.sales} offers={availability.offers} />
      ) : (
        <Cards title="Uit deze gids" items={first} />
      )}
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
