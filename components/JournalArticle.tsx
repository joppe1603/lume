import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Frame, GuideCard } from './jelly/Store'
import LabelCheck from './mauyi/LabelCheck'
import GuideBridge from './mauyi/GuideBridge'
import { jellyGuides } from '@/lib/jelly'
import type { getAllPosts } from '@/lib/journal'
import { bySlug, collectionPreview, guideList, guideUrl, isInstalled, productUrl } from '@/lib/collectie'
import './journal-article.css'

type ArticleProps = {
  slug: string
  title: string
  category: string
  excerpt: string
  date: string
  readTime: string
  image: string
  imageAlt?: string
  headings?: { id: string; label: string }[]
  related: ReturnType<typeof getAllPosts>
  children: ReactNode
}

type Route = [string, string]
function JournalLinks({ slug }: { slug: string }) {
  const guide = (key: string): Route | undefined => {
    const item = guideList.find((g) => g.slug === key)
    if (item) return [guideUrl(item), item.cta]
  }
  const product = (key: string): Route | undefined => {
    const item = bySlug.get(key)
    if (!item || !(isInstalled(item) || collectionPreview)) return
    return [productUrl(item), item.name + (isInstalled(item) ? '' : ' · Concept')]
  }
  const sequence: Route = ['/journal/skincare-routine-volgorde', 'De volgorde van je routine']
  const sun: Route = ['/journal/zonnebescherming-skincare-routine', 'Zonnebrand in je routine']
  const ingredients: Route = ['/ingredients#etiketcheck', 'Lees je etiket']
  const face: Route = ['/shop/gezicht', 'Alle gezichtsverzorging']
  const links: Record<string, (Route | undefined)[]> = {
    'bakuchiol-vs-retinol': [guide('serum-of-olie'), ['/journal/wat-is-bakuchiol', 'Wat is bakuchiol?']],
    'waarom-minder-beter-werkt': [guide('ochtend'), face],
    'retinol-beginners-gids': [guide('avond'), sun],
    'huidbarriere-herstellen': [
      guide('creme-kiezen'),
      ['/journal/droge-huid-routine-verzorging', 'Een routine voor de droge huid'],
    ],
    'niacinamide-serum-gids': [guide('serum-of-olie') || sequence, product('niacinamide-exosomen-serum')],
    'vitamine-c-serum-gids': [guide('ochtend'), product('vitamine-c-serum')],
    'hyaluronzuur-serum-gids': [guide('creme-kiezen'), product('jelly-serum')],
    'huidverzorging-routine-ochtend-avond': [
      ['/routine/ochtend#ochtendset', 'Stel je eigen ochtendset samen'],
      guide('avond'),
    ],
    'retinol-niacinamide-samen-gebruiken': [sequence, ingredients],
    'pigmentvlekken-verminderen-serum': [['/journal/acne-littekens-verminderen', 'Litteken of vlekje?'], sun],
    'retinol-bijwerkingen-gevoelige-huid': [
      ingredients,
      ['/journal/huidbarriere-herstellen', 'Lees over de huidbarrière'],
    ],
    'porieen-verkleinen-tips': [guide('reinigen'), ingredients],
    'skincare-routine-volgorde': [guide('ochtend'), guide('avond')],
    'collageen-stimuleren-huid': [guide('creme-kiezen'), sun],
    'niacinamide-gevoelige-huid': [ingredients, ['/journal/niacinamide-serum-gids', 'Lees over niacinamide']],
    'bakuchiol-zwangerschap': [['/journal/wat-is-bakuchiol', 'Wat is bakuchiol?'], ingredients],
    'wat-is-bakuchiol': [
      guide('serum-of-olie'),
      ['/journal/bakuchiol-vs-retinol', 'Bakuchiol en retinol vergelijken'],
    ],
    'acne-littekens-verminderen': [
      ['/journal/pigmentvlekken-verminderen-serum', 'Een vlekje na een puistje'],
      sun,
    ],
    'zonnebescherming-skincare-routine': [guide('ochtend'), sequence],
    'droge-huid-routine-verzorging': [guide('creme-kiezen') || guide('ochtend'), face],
  }
  const visible = links[slug]?.filter((link): link is Route => !!link)
  if (!visible?.length) return null
  return (
    <aside
      className="mc-journal-link action-row"
      style={{ justifyContent: 'center', paddingInline: 'var(--gutter)' }}
    >
      {visible.map(([href, label]) => (
        <Link className="text-link" key={href} href={href} prefetch={false}>
          {label}
        </Link>
      ))}
    </aside>
  )
}

export default function JournalArticle({
  slug,
  title,
  category,
  excerpt,
  date,
  readTime,
  image,
  imageAlt,
  headings,
  related,
  children,
}: ArticleProps) {
  const hyaluron = slug === 'hyaluronzuur-serum-gids'
  const morning = slug === 'huidverzorging-routine-ochtend-avond'
  const barrier = slug === 'huidbarriere-herstellen'
  return (
    <Frame>
      <main className="reading">
        <nav className="ma-breadcrumbs" aria-label="Kruimelpad">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-hidden="true">/</span>
              <Link href="/journal">Journal</Link>
            </li>
            <li>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{title}</span>
            </li>
          </ol>
        </nav>
        <article>
          <header className="reading-cover">
            <div className="reading-title">
              <p className="reading-label">{category}</p>
              <h1>{title}</h1>
              <p className="lead">{excerpt}</p>
              {hyaluron && (
                <div className="action-row reading-quick">
                  <a href="#etiketcheck" className="action">
                    Check mijn etiket
                  </a>
                  <Link className="text-link" href="/hyaluronzuur-serum#vergelijken">
                    Vergelijk acht formules
                  </Link>
                </div>
              )}
              {morning && (
                <div className="action-row reading-quick">
                  <Link
                    className="action"
                    href="/products/jelly-serum?via=huidverzorging-routine-ochtend-avond#verkrijgbaar"
                  >
                    Bekijk Jelly Serum · 30 ml voor €39
                  </Link>
                </div>
              )}
              {barrier && (
                <div className="action-row reading-quick">
                  <Link className="text-link" href="/ingredients#etiketcheck">
                    Herken parfum op je etiket
                  </Link>
                </div>
              )}
              <p className="reading-meta">
                {date} <span aria-hidden="true">·</span> {readTime} lezen
              </p>
            </div>
            <figure className="reading-photo">
              <Image
                src={image}
                alt={imageAlt || ''}
                fill
                priority
                sizes="(max-width: 760px) 100vw, 45vw"
                unoptimized={image.startsWith('http')}
              />
            </figure>
          </header>
          <div className="reading-layout">
            <aside className="reading-rail">
              {headings?.length ? (
                <nav className="reading-contents" aria-label="In dit artikel">
                  <h2 className="reading-label">In dit artikel</h2>
                  <ul>
                    {headings.map((item) => (
                      <li key={item.id}>
                        <a href={'#' + item.id}>{item.label}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : (
                <Link className="text-link" href="/journal">
                  Alle gidsen
                </Link>
              )}
            </aside>
            <div className="reading-body">
              {children}
              {hyaluron && <LabelCheck />}
              {barrier ? (
                <aside className="reading-bridge">
                  <h2>Liever zonder parfum?</h2>
                  <p>
                    Het Jelly Serum bevat parfum. In de vergelijking kun je de producten laten zien die hun
                    fabrikant als parfumvrij beschrijft.
                  </p>
                  <div className="action-row">
                    <Link className="action action-outline" href="/hyaluronzuur-serum#vergelijken">
                      Vergelijk op geur
                    </Link>
                  </div>
                </aside>
              ) : morning ? null : jellyGuides.some((g) => g.slug === slug) ? (
                <GuideCard slug={slug} />
              ) : (
                <GuideBridge slug={slug} />
              )}
            </div>
          </div>
        </article>
        <JournalLinks slug={slug} />
        {related.length > 0 && (
          <section className="journal-shelf" aria-labelledby="meer-lezen">
            <div className="shelf-header">
              <h2 className="heading" id="meer-lezen">
                Verder lezen
              </h2>
              <Link className="text-link" href="/journal">
                Alle artikelen
              </Link>
            </div>
            <div className="shelf-items">
              {related.map((item) => (
                <Link key={item.slug} href={'/journal/' + item.slug}>
                  <figure>
                    <Image src={item.image} alt="" fill sizes="(max-width: 640px) 28vw, 30vw" />
                  </figure>
                  <div>
                    <small>
                      {item.category} &nbsp; / &nbsp; {item.readTime} lezen
                    </small>
                    <h3>{item.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </Frame>
  )
}
