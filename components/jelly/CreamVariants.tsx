'use client'

import { designViews } from '@/lib/collectie/atelier'
import { useState } from 'react'
import ProductGallery from './ProductGallery'
import './CreamVariants.css'

type View = { src: string; label: string; alt: string }
type Bottle = { id: string; label: string; inSet: boolean; image: string }

function designPhotos({ image, label }: Bottle): View[] {
  const subject = 'Ontwerp van de MAUYI Dagcrème · ' + label
  return [
    { src: image, label: 'Ontwerp', alt: subject },
    ...designViews(image, 'MAUYI Dagcrème · ' + label).map((view) => ({
      src: view.src,
      label: view.title,
      alt: view.alt,
    })),
  ]
}

export default function CreamVariants({ variants, photos }: { variants: Bottle[]; photos: readonly View[] }) {
  // This state changes the pictures only. The checkout always uses the same 50 ml companion.
  const [preview, setPreview] = useState<string>()
  const standard = variants.find((variant) => variant.inSet)
  if (!standard || variants.length < 2) return null
  const selected = variants.find((variant) => variant.id === preview) || standard

  return (
    <section className="ma-cream" id="uitvoeringen" aria-labelledby="ma-cream-title" data-hide-sticky>
      <div className="ma-cream-info">
        <h2 id="ma-cream-title">Vergelijk de flacons</h2>
        <p>
          Bij het serum hoort de witte flacon van 50 ml. De andere flacons zijn alleen als ontwerp te
          bekijken.
        </p>
        <ul className="ma-cream-types" aria-label="Uitvoeringen van de dagcrème">
          {variants.map((variant) => (
            <li key={variant.id}>
              <button
                type="button"
                aria-controls="ma-cream-images"
                aria-pressed={variant === selected}
                onClick={() => setPreview(variant.id)}
              >
                <img src={variant.image} loading="lazy" decoding="async" width={110} height={138} alt="" />
                <strong>
                  {variant.label.replace('witte verpakking', 'wit').replace('zwarte verpakking', 'zwart')}
                </strong>
                <span>{variant.inSet ? 'In de set' : 'Ontwerp'}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div id="ma-cream-images">
        <span className="sr-only" aria-live="polite">
          {selected.label} · {selected.inSet ? 'In de set' : 'Ontwerp'}
        </span>
        <ProductGallery key={selected.id} photos={selected.inSet ? [...photos] : designPhotos(selected)} />
      </div>
    </section>
  )
}
