import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Frame, GuideCard } from './jelly/Store'
import LabelCheck from './mauyi/LabelCheck'
import GuideBridge from './mauyi/GuideBridge'
import { jellyGuides } from '@/lib/jelly'
import type { getAllPosts } from '@/lib/journal'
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
                  <Link href="/serumtest" className="action">
                    Maak mijn routinekaart
                  </Link>
                  <a className="text-link" href="#sectie-0">
                    Bekijk de volgorde
                  </a>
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
              ) : jellyGuides.some((g) => g.slug === slug) ? (
                <GuideCard slug={slug} />
              ) : (
                <GuideBridge slug={slug} />
              )}
            </div>
          </div>
        </article>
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
