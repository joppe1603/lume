import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Frame, GuideCard } from './jelly/Store'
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

export default function JournalArticle({slug,title,category,excerpt,date,readTime,image,imageAlt,headings,related,children}: ArticleProps) {
  return <Frame><main className="reading">
    <nav className="reading-crumb" aria-label="Broodkruimelpad">
      <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/journal">Journal</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span>
    </nav>
    <article>
      <header className="reading-cover">
        <div className="reading-title"><p className="reading-label">{category}</p><h1>{title}</h1>
          <p className="reading-intro">{excerpt}</p><p className="reading-meta">{date} <span aria-hidden="true">·</span> {readTime} lezen</p>
        </div>
        <div className="reading-photo"><Image src={image} alt={imageAlt || ''} fill priority sizes="(max-width: 760px) 100vw, 45vw" unoptimized={image.startsWith('http')}/></div>
      </header>
      <div className="reading-layout">
        <aside className="reading-rail">
          {headings?.length ? <nav className="reading-contents" aria-label="In dit artikel">
            <h2 className="reading-label">In dit artikel</h2>
            <ul>{headings.map(item=><li key={item.id}><a href={'#'+item.id}>{item.label}</a></li>)}</ul>
          </nav> : <Link className="reading-back" href="/journal">← Alle gidsen</Link>}
        </aside>
        <div className="reading-body">{children}
          {jellyGuides.some(g=>g.slug===slug) ? <GuideCard slug={slug}/> :
            <aside className="reading-routine"><Link href="/routine">Zo gebruik je een serum in je routine <span aria-hidden="true">→</span></Link></aside>}
        </div>
      </div>
    </article>
    {related.length > 0 && <section className="reading-more" aria-labelledby="meer-lezen">
      <div className="reading-more-head"><h2 id="meer-lezen">Verder lezen</h2><Link href="/journal">Alle gidsen <span aria-hidden="true">↗</span></Link></div>
      <div className="reading-more-grid">{related.map(item=><Link key={item.slug} href={'/journal/'+item.slug}>
        <div className="reading-thumb"><Image src={item.image} alt="" fill sizes="(max-width: 640px) 28vw, 30vw"/></div>
        <div><small>{item.category} · {item.readTime} lezen</small><h3>{item.title}</h3></div>
      </Link>)}</div>
    </section>}
  </main></Frame>
}
