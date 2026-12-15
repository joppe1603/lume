import Link from 'next/link'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { Frame } from './Store'
import { JELLY_URL, JELLY_PRICE } from '@/lib/jelly'
import './editorial.css'

type Story = {
  title: string
  intro: string
  image?: string
  alt?: string
  children: ReactNode
  actions?: ReactNode
  next?: { href: string; label: string }
  product?: string
}

export default function Editorial({ title, intro, image, alt, children, actions, next, product }: Story) {
  return (
    <Frame>
      <main className="story">
        <header className={image ? 'story-hero' : 'service-intro'}>
          <div>
            <h1>{title}</h1>
            <p className="lead">{intro}</p>
            {actions && <div className="action-row">{actions}</div>}
          </div>
          {image && (
            <figure>
              <Image src={image} alt={alt || ''} fill sizes="(max-width: 720px) 100vw, 46vw" priority />
            </figure>
          )}
        </header>
        <div className="story-body">{children}</div>
        {product && <ProductLink via={product} next={next} />}
        {next && !product && (
          <div className="service-next">
            <Link className="action action-outline" href={next.href}>
              {next.label}
            </Link>
          </div>
        )}
      </main>
    </Frame>
  )
}

function ProductLink({ via, next }: { via: string; next?: Story['next'] }) {
  return (
    <aside className="story-product" aria-label="Het serum">
      <figure>
        <Image
          src="/jelly/flacon-en-doos.webp"
          alt="Jelly Serum in de MAUYI-verpakking"
          fill
          sizes="(max-width: 720px) 100vw, 40vw"
        />
      </figure>
      <div>
        <h2 className="heading">Jelly Serum</h2>
        <p className="lead">€{JELLY_PRICE} voor 30 ml, inclusief bezorging in Nederland</p>
        <div className="action-row">
          <Link className="action" href={JELLY_URL + '?via=' + via}>
            Bekijk het serum
          </Link>
          {next && (
            <Link className="text-link" href={next.href}>
              {next.label}
            </Link>
          )}
        </div>
      </div>
    </aside>
  )
}
