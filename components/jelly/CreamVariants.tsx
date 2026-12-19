'use client'

import { unitPriceText } from '@/lib/eenheidsprijs'
import { useEffect, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import ProductChoice from '@/components/collectie/ProductChoice'
import ProductGallery from './ProductGallery'
import './CreamVariants.css'

export type Bottle = {
  id: string
  size: string
  pump: string
  price: number
  image: string
  photos: { src: string; label: string; alt: string }[]
}

type Props = {
  variants: Bottle[]
  initialId: string
  intro: string
  benefits: ReactNode
  children: ReactNode
}

export default function CreamVariants({ variants, initialId, intro, benefits, children }: Props) {
  const router = useRouter()
  const [picked, setPicked] = useState(initialId)
  useEffect(() => setPicked(initialId), [initialId])
  const selected = variants.find((variant) => variant.id === picked) ?? variants[0]
  if (!selected) return null

  function select(id: string) {
    setPicked(id)
    // Keep an explicit set, its extras, and any inbound campaign parameters intact.
    const url = new URL(window.location.href)
    url.searchParams.set('variant', id)
    router.replace(url.pathname + url.search + url.hash, { scroll: false })
  }

  const description = selected.size + ' · ' + selected.pump
  return (
    <>
      <ProductGallery
        key={selected.id}
        photos={selected.photos}
        campaign={{ photo: selected.image, product: 'MAUYI Dagcrème · ' + description }}
      />
      <div className="companion-info" id="set-info">
        <div className="companion-heading">
          <h1 id="companion-title">
            Dagcrème
            <span>{description}</span>
          </h1>
          <strong aria-live="polite">
            <span className="sr-only">{description}, </span>€{selected.price}
          </strong>
        </div>
        <small>{unitPriceText(selected.price, selected.size)}</small>
        <p className="companion-lead">{intro} Bevat parfum.</p>
        <fieldset className="ma-cream" id="uitvoeringen">
          <legend>Kies je flacon</legend>
          <div className="ma-cream-types">
            {variants.map((variant) => (
              <label key={variant.id} className={variant.id === selected.id ? 'chosen' : undefined}>
                <input
                  type="radio"
                  name="variant"
                  value={variant.id}
                  checked={variant.id === selected.id}
                  onChange={() => select(variant.id)}
                />
                <span>{variant.size}</span>
                <small>{variant.pump}</small>
              </label>
            ))}
          </div>
        </fieldset>
        <ProductChoice key={selected.id} variant={selected.id} />
        {benefits}
        {children}
      </div>
    </>
  )
}
