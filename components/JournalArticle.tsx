import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Frame, GuideCard } from './jelly/Store'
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
              {jellyGuides.some((g) => g.slug === slug) ? (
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
