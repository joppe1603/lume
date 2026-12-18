import { studioViews } from '@/lib/collectie/atelier'
import { pictureSrc } from '@/lib/collectie/beeld'
import Image from 'next/image'

export function PackShot({ photo, name, eager = false, sizes, full = false }: {
  photo: string
  name?: string
  eager?: boolean
  sizes?: string
  full?: boolean
}) {
  const front = studioViews(photo,name || '')[0]
  const model = photo.startsWith('/ontwerpen/')
  return (
    <span
      className={'mc-image ' + (model ? 'mc-printed' : 'mc-original')}
      data-photo={front ? 'studio' : model ? 'ontwerp' : photo}
    >
      <Image
        src={front?.src ?? pictureSrc(photo)}
        alt={name ? front?.alt ?? (model ? 'MAUYI-verpakkingsontwerp voor ' + name : name) : ''}
        sizes={sizes ?? (eager ? '(max-width: 730px) 90vw, 460px' : '90px')}
        unoptimized={full}
        priority={eager}
        loading={eager || full ? 'eager' : 'lazy'}
        fetchPriority={eager || full ? 'high' : 'low'}
        decoding="async"
        width={696}
        height={870}
      />
    </span>
  )
}
export function Scene({ index }: { index: number }) {
  return (
    <span
      className="mc-scene"
      aria-hidden="true"
      style={{ backgroundPosition: (index % 3) * 50 + '% ' + Math.floor(index / 3) * 50 + '%' }}
    />
  )
}
