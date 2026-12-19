import { hasOffer } from '@/lib/collectie/store'
import { designFile } from '@/lib/collectie/beeld'
import Link from 'next/link'
import { type Product, productUrl, installed } from '@/lib/collectie'
import { editorialImage, guidance, detailLabel } from '@/lib/collectie/advies'
import { PackShot, Scene } from './Pack'

export function Advice({ item }: { item: Product }) {
  const copy = guidance(item)
  if (!copy) return null
  const alt = copy.other
  return (
    <section className="mc-advice" id="keuzeadvies" aria-labelledby="mc-answer-title">
      <div className="mc-scene-frame">
        <Scene index={editorialImage(item)} />
      </div>
      <div className="mc-response">
        <h2 id="mc-answer-title">{copy.question}</h2>
        <p>{copy.answer}</p>
        <p className="mc-tip">{copy.tip}</p>
        {alt && (
          <Link className="mc-instead" href={productUrl(alt)} prefetch={false}>
            <PackShot photo={installed[alt.slug]?.image ?? designFile(alt, alt.options.find(o => !o.incomplete && hasOffer({ options: [o] }))?.id)} />
            <span>
              <strong>{alt.name}</strong>
              <span>{copy.difference}</span>
              <small>{[detailLabel(alt), !hasOffer(alt) && 'Productgids'].filter(Boolean).join(' · ')}</small>
            </span>
            <span className="text-link">Bekijk</span>
          </Link>
        )}
      </div>
    </section>
  )
}
