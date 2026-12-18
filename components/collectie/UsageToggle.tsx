import Image from 'next/image'
import { campaignThumb } from '@/lib/collectie/campaign'
import css from './UsageToggle.module.css'

type Props = {
  model?: { src: string }
  views: ({ src: string } | { inside: unknown })[]
  active: number
  select: (index: number) => void
}

/** Reuse the filmstrip thumbnail, never the full model photo, until selected. */
export function UsageToggle({ model, views, active, select }: Props) {
  if (!model) return null
  const index = views.findIndex((view) => 'src' in view && view.src === model.src)
  if (index < 1 || !('src' in views[0])) return null
  const back = index === active
  const preview = back ? views[0].src : model.src
  return (
    <button
      type="button"
      className={css.toggle}
      aria-label={back ? 'Product bekijken' : 'In gebruik bekijken'}
      onClick={() => select(back ? 0 : index)}
    >
      <Image
        src={campaignThumb(preview)}
        unoptimized={preview.startsWith('/kassa/')}
        alt=""
        width={64}
        height={64}
        loading="lazy"
        fetchPriority="low"
      />
      {back ? 'Product' : 'In gebruik'}
    </button>
  )
}
