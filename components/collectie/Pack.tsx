// Pack shots are design studies unless a commissioned image is provided.
export function PackShot({
  photo,
  name,
  eager = false,
}: {
  photo: number | string
  name?: string
  eager?: boolean
}) {
  const alt = name ? (typeof photo === 'string' ? name : 'Verpakkingsontwerp voor ' + name) : ''
  if (typeof photo === 'string')
    return (
      <span className="mc-image">
        <img
          src={'/jelly/' + photo + '.webp'}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          width={480}
          height={540}
        />
      </span>
    )
  const i = photo % 16
  return (
    <span className="mc-image">
      <span
        className={'mc-model' + (photo >= 16 ? ' mc-model-b' : '')}
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={!alt || undefined}
        style={{ backgroundPosition: ((i % 4) * 100) / 3 + '% ' + (Math.floor(i / 4) * 100) / 3 + '%' }}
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
