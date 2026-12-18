'use client'

import { designViews, studioViews } from '@/lib/collectie/atelier'
import ProductChoice from '../collectie/ProductChoice'
import { useState } from 'react'
import ProductGallery from './ProductGallery'
import './CreamVariants.css'

type View = { src: string; label: string; alt: string }
type Bottle = { id: string; label: string; inSet: boolean; image: string }

const mini = 'moisturising-day-cream-3'
function caption(v: Bottle) {
  return v.inSet ? 'In de set' : v.id === mini ? 'Reisformaat' : 'Ontwerp'
}
function designPhotos({ image, label }: Bottle): View[] {
  const views = studioViews(image, 'MAUYI Dagcrème · ' + label)
  if (views.length) return views.map(({src,title,alt}) => ({src,label:title,alt}))
  const subject = 'Ontwerp van de MAUYI Dagcrème · ' + label
  return [
    { src: image, label: 'Ontwerp', alt: subject },
    ...designViews(image, 'MAUYI Dagcrème · ' + label).filter(view => view.title !== 'In het licht').map((view) => ({
      src: view.src,
      label: view.title,
      alt: view.alt,
    })),
  ]
}

export default function CreamVariants({ variants, photos }: { variants: Bottle[]; photos: readonly View[] }) {
  const [preview, setPreview] = useState(mini)
  const standard = variants.find((variant) => variant.inSet)
  if (!standard || variants.length < 2) return null
  const selected = variants.find((variant) => variant.id === preview) || standard

  return (
    <section className="ma-cream" id="uitvoeringen" aria-labelledby="ma-cream-title" data-hide-sticky>
      <div className="ma-cream-info">
        <h2 id="ma-cream-title">Vergelijk de flacons</h2>
        <p>
          De ochtendset bevat de witte flacon van 50 ml. Kies voor onderweg de losse flacon van 15 ml.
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
                <img src={variant.inSet ? photos[0].src : designPhotos(variant)[0].src} loading="lazy" decoding="async" width={110} height={138} alt="" />
                <strong>
                  {variant.label.replace('witte verpakking', 'wit').replace('zwarte verpakking', 'zwart')}
                </strong>
                <span>{caption(variant)}</span>
              </button>
            </li>
          ))}
        </ul>
        {(selected.inSet || selected.id === mini) && <ProductChoice key={selected.id} variant={selected.id} />}
      </div>
      <div id="ma-cream-images">
        {!selected.inSet && selected.id !== mini && <small>Concept · {selected.label}</small>}
        <span className="sr-only" aria-live="polite">
          {selected.label} · {caption(selected)}
        </span>
        <ProductGallery
          key={selected.id}
          photos={selected.inSet ? [...photos] : designPhotos(selected)}
          campaign={{
            photo: selected.inSet ? '/ontwerpen/dagcreme.webp' : selected.image,
            product: 'MAUYI Dagcrème · ' + selected.label,
          }}
        />
      </div>
    </section>
  )
}
