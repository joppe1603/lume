import Link from 'next/link'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { Frame } from './Store'
import './editorial.css'

type Story = {
  title: string
  intro: string
  image?: string
  alt?: string
  children: ReactNode
  actions?: ReactNode
  next?: { href: string; label: string }
}

export default function Editorial({ title, intro, image, alt, children, actions, next }: Story) {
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
        {next && (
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
