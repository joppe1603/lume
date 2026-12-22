import Image from 'next/image'
import { campaignThumb } from '@/lib/collectie/campaign'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Frame } from './jelly/Frame'
import LabelCheck from './mauyi/LabelCheck'
import ArticlePick, { RoutinePick } from './mauyi/ArticlePick'
import GuideBridge from './mauyi/GuideBridge'
import type { getAllPosts } from '@/lib/journal'
import { guideList, guideUrl } from '@/lib/collectie'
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
  questions?: { id: string; label: string }[]
  related: ReturnType<typeof getAllPosts>
  children: ReactNode
}

type Route = [string, string]
function JournalLinks({ slug }: { slug: string }) {
  const guide = (key: string): Route | undefined => {
    const item = guideList.find((g) => g.slug === key)
    if (item) return [guideUrl(item), item.cta]
  }
  const sequence: Route = ['/journal/skincare-routine-volgorde', 'De volgorde van je routine']
  const sun: Route = ['/journal/zonnebescherming-skincare-routine', 'Zonnebrand in je routine']
  const ingredients: Route = ['/ingredients#etiketcheck', 'Lees je etiket']
  const creams: Route = ['/shop/gezicht/gezichtscremes', 'Gezichtscrèmes vergelijken']
  const cleansers: Route = ['/shop/gezicht/reiniging', 'Gezichtsreinigers vergelijken']
  const serums: Route = ['/shop/gezicht/serums', 'Serums vergelijken']
  const links: Record<string, (Route | undefined)[]> = {
    'parfumvrij-of-geurloos': [guide('creme-kiezen'), ['/shop/gezicht/zonder-parfum', 'Alle crèmes zonder parfum']],
    'leave-in-of-conditioner': [['/shop/haar/krullen', 'Verzorging voor krullen'], ['/routine/keratine', 'Keratine op je wasdag']],
    'bakuchiol-vs-retinol': [guide('serum-of-olie'), ['/journal/wat-is-bakuchiol', 'Wat is bakuchiol?']],
    'waarom-minder-beter-werkt': [guide('ochtend'), cleansers],
    'retinol-beginners-gids': [guide('avond'), sun],
    'huidbarriere-herstellen': [
      guide('creme-kiezen'),
      ['/journal/droge-huid-routine-verzorging', 'Een routine voor de droge huid'],
    ],
    'niacinamide-serum-gids': [guide('serum-of-olie') || sequence, ['/routine/duos#niacinamide', 'Serum en crème als duo']],
    'vitamine-c-serum-gids': [guide('ochtend'), serums],
    'hyaluronzuur-serum-gids': [guide('creme-kiezen'), ['/routine/duos#hyaluronzuur', 'Een duo met hyaluronzuur']],
    'huidverzorging-routine-ochtend-avond': [
      ['/routine/ochtend', 'Kies de stappen voor de ochtend'],
      guide('avond'),
      cleansers,
    ],
    'retinol-niacinamide-samen-gebruiken': [sequence, ingredients],
    'pigmentvlekken-verminderen-serum': [['/journal/acne-littekens-verminderen', 'Litteken of vlekje?'], sun],
    'retinol-bijwerkingen-gevoelige-huid': [
      ingredients,
      ['/journal/huidbarriere-herstellen', 'Lees over de huidbarrière'],
    ],
    'porieen-verkleinen-tips': [guide('reinigen'), cleansers],
    'skincare-routine-volgorde': [guide('ochtend'), guide('avond'), creams],
    'collageen-stimuleren-huid': [guide('creme-kiezen'), ['/shop/gezicht/peptiden', 'Producten met peptiden']],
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
    'droge-huid-routine-verzorging': [guide('creme-kiezen') || guide('ochtend'), cleansers],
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
  questions,
  related,
  children,
}: ArticleProps) {
  const quickCompare: Record<string, Route> = {
    'hyaluronzuur-serum-gids': ['/shop/gezicht/serums#vergelijk-hyaluronzuur', 'Vergelijk gel en serum'],
    'niacinamide-serum-gids': ['/shop/gezicht/niacinamide#vergelijken', 'Vergelijk de formules'],
    'bakuchiol-vs-retinol': ['/shop/gezicht/retinol-alternatieven#vergelijken', 'Vergelijk twee alternatieven'],
    'huidbarriere-herstellen': ['/shop/gezicht/zonder-parfum#vergelijken', 'Crèmes zonder parfum'],
    'parfumvrij-of-geurloos': ['/shop/gezicht/zonder-parfum#vergelijken', 'Vergelijk de crèmes'],
    'leave-in-of-conditioner': ['/shop/haar/keratine#vergelijken', 'Vergelijk conditioner en mist'],
    'vitamine-c-serum-gids': ['/shop/gezicht/serums#vergelijk-mini-vitamine-c', 'Vergelijk mini en flacon'],
  }
  const quick = Object.hasOwn(quickCompare, slug) ? quickCompare[slug] : undefined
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
              <p className="lead">{morning ? 'Serum komt vóór je crème. Kies een moment voor de volgorde van alle stappen.' : excerpt}</p>
              {['bidens-pilosa-of-bakuchiol', 'retinol-beginners-gids', 'bakuchiol-vs-retinol', 'retinol-niacinamide-samen-gebruiken'].includes(slug) && <ArticlePick kind="evening" />}
              {hyaluron && <ArticlePick kind="hydration" />}
              {morning && <RoutinePick />}
              {slug === 'droge-huid-routine-verzorging' && (
                <div className="action-row reading-quick">
                  <a className="action" href="#dagroutine">Bekijk de routine</a>
                  <a className="text-link" href="#cremekeuze">Kies een crème</a>
                </div>
              )}
              {quick && (
                <div className="action-row reading-quick">
                  <Link className="action" href={quick[0]} prefetch={false}>{quick[1]}</Link>
                  {hyaluron && <a href="#etiketcheck" className="text-link">Check mijn etiket</a>}
                  {barrier && <Link className="text-link" href="/ingredients#etiketcheck">Herken parfum op je etiket</Link>}
                </div>
              )}
              {morning && (
                <div className="action-row reading-quick">
                  <a className="action" href="#ochtendstappen">Lees de uitleg per stap</a>
                  <Link className="text-link" href="/routine/avond">Kies je avondroutine</Link>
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
                unoptimized={image.startsWith('http') || image.startsWith('/kassa/')}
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
                  {!!questions?.length && (
                    <div className="reading-questions">
                      <p className="reading-label">Direct naar het antwoord</p>
                      {questions.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}
                    </div>
                  )}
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
                  <h2>Welke crème is er zonder parfum?</h2>
                  <p>
                    Zet een lichte en een rijke crème zonder parfum naast elkaar. Vergelijk de ingrediënten,
                    de inhoud en de prijs per 100 ml.
                  </p>
                  <div className="action-row">
                    <Link className="action action-outline" href="/shop/gezicht/zonder-parfum#vergelijken">
                      Vergelijk de crèmes
                    </Link>
                  </div>
                </aside>
              ) : morning || hyaluron || slug === 'droge-huid-routine-verzorging' ? null : (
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
                    <Image src={campaignThumb(item.image)} unoptimized={item.image.startsWith('/kassa/')} alt="" fill sizes="(max-width: 640px) 28vw, 30vw" />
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
