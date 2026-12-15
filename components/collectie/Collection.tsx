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
  shortSize,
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
import { PackShot } from './Pack'
import { Advice } from './Advice'
import { Frame } from '@/components/jelly/Frame'
import { BuildRoutine, Filter, VariantSelection } from './Controls'
import { jellySalesOpen } from '@/lib/jelly-service'
import './collectie.css'
import './advies.css'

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
function Pack({ item, hero = false }: { item: Product; hero?: boolean }) {
  return (
    <PackShot
      photo={installed[item.slug]?.image ?? item.photo}
      name={hero ? item.name : undefined}
      eager={hero}
    />
  )
}
function ProductCard({ item: p }: { item: Product }) {
  const live = installed[p.slug]
  return (
    <Link className="mc-product" href={productUrl(p)} prefetch={false}>
      <Pack item={p} />
      <div className="mc-line-name">
        <strong>{p.name}</strong>
        {live && <span>{live.price}</span>}
      </div>
      <small>
        {shortSize(p)}
        {!live && (shortSize(p) ? ' · Concept' : 'Concept')}
      </small>
    </Link>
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
  const r = primaryGuide(p)
  return (
    <div className="mc-wrap mc-more" data-hide-sticky>
      {item === 'dagcreme' && (
        <section id="uitvoeringen" className="mc-versions">
          <h2>Andere uitvoeringen</h2>
          <p>Ontwerpvoorbeelden, niet te bestellen. Je selectie bij het serum blijft gelijk.</p>
          <ul>
            {p.options.map((opt) => (
              <li key={opt.id}>{opt.label}</li>
            ))}
          </ul>
        </section>
      )}
      <Advice item={p} />
      <Guides guides={r ? [r] : []} title="In je routine" />
      <Cards title="Ook voor je gezicht" items={related(p).slice(0, 3)} />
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
  return (
    <Page>
      <Crumbs trail={[]} />
      <h1>De collectie</h1>
      <Categories />
      <Cards
        title="Voor je gezicht"
        items={productLinks([
          'jelly-serum',
          'reinigingsmelk',
          'dagcreme',
          ...(collectionPreview ? ['peptidenserum'] : []),
        ])}
      />
      <BuildRoutine sales={await jellySalesOpen()} />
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
  const list = groupItems(g)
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
export function FamilyPage({ product: p }: { product: Product }) {
  const g = departments.find((z) => z.slug === p.group)!
  const guide = primaryGuide(p)
  const advice = guidance(p)
  const meta = productGuideMeta(p)
  return (
    <Page>
      <Crumbs
        trail={[
          [groupUrl(g), g.name],
          [productUrl(p), p.name],
        ]}
      />
      <Schema
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': root + productUrl(p) + '#pagina',
          url: root + productUrl(p),
          name: p.name,
          description: meta.description,
          inLanguage: 'nl-NL',
          about: { '@type': 'Thing', name: p.name },
          isPartOf: { '@type': 'CollectionPage', name: g.title, url: root + groupUrl(g) },
          relatedLink: [
            ...(guide ? [root + guideUrl(guide)] : []),
            ...(advice?.other ? [root + productUrl(advice.other)] : []),
          ],
        }}
      />
      <section className="mc-detail">
        <Pack item={p} hero />
        <div>
          <Link href={groupUrl(g) + '?soort=' + encodeURIComponent(p.section)} className="mc-kicker">
            {p.section}
          </Link>
          <h1>{p.name}</h1>
          <p>{p.intro}</p>
          {advice && (
            <a className="mc-link-advice" href="#keuzeadvies">
              Gebruik en keuzeadvies
            </a>
          )}
          <VariantSelection items={readyChoices(p)} makeup={p.group === 'make-up'} />
          <p className="mc-note">Ontwerpvoorbeeld · Nog niet te bestellen</p>
          {guide ? (
            <Link className="action" href={guideUrl(guide)}>
              {guide.cta}
            </Link>
          ) : (
            <Link href={groupUrl(g)} className="action">
              Bekijk {g.name.toLowerCase()}
            </Link>
          )}
        </div>
      </section>
      <Advice item={p} />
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
      {isMorning ? (
        <BuildRoutine sales={await jellySalesOpen()} />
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
