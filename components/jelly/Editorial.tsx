import Link from 'next/link'
import './editorial.css'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { Frame } from './Store'
import { JELLY_URL } from '@/lib/jelly'

type Story = {
  category: string
  title: string
  accent: string
  intro: string
  image: string
  alt: string
  children: ReactNode
  next: {href: string, label: string}
}
export default function Editorial({ category, title, accent, intro, image, alt, children, next }: Story) {
  return <Frame><main className="ma-story" data-service={category === 'Klantenservice' || undefined}>
    <header className="ma-story-head"><div><p className="j-kicker">{category}</p><h1>{title} <i>{accent}</i></h1><p>{intro}</p></div>
      <figure><Image src={image} alt={alt} fill sizes="(max-width: 700px) 100vw, 45vw" priority/></figure></header>
    <div className="ma-story-body">{children}</div>
    <aside className="ma-story-next"><Link href={next.href}>{next.label} <span aria-hidden="true">→</span></Link></aside>
  </main></Frame>
}
export function ProductLink({via}:{via:string}) {
  return <Link className="ma-story-link" href={JELLY_URL+'?via='+via}>Ontdek het Jelly Serum <span aria-hidden="true">→</span></Link>
}
