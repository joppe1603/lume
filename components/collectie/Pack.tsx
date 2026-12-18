import { studioViews } from '@/lib/collectie/atelier'
import { pictureSrc } from '@/lib/collectie/beeld'

export function PackShot({ photo, name, eager = false }: { photo: string; name?: string; eager?: boolean }) {
  const front = studioViews(photo,name || '')[0]
  const model = photo.startsWith('/ontwerpen/')
  return (
    <span
      className={'mc-image ' + (model ? 'mc-printed' : 'mc-original')}
      data-photo={front ? 'studio' : model ? 'ontwerp' : photo}
    >
      <img
        src={front?.src ?? pictureSrc(photo)}
        alt={name ? (model ? 'MAUYI-verpakkingsontwerp voor ' + name : name) : ''}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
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
