import manifest from './atelier.json'

// A partial batch is valid. Only expose files present at build time.
// The lookup key comes from the controlled product picture, never a query parameter.
const available: Record<string, readonly string[]> = manifest

export function designViews(photo: string, product: string, group = false) {
  const name = /^\/ontwerpen\/([a-z0-9][a-z0-9-]*)\.webp$/.exec(photo)?.[1]
  if (!name) return []
  const images: { src: string; title: string; alt: string }[] = []
  if (name === 'leave-in-conditioner')
    images.push({
      src: '/zelf/leave-in-conditioner.jpg',
      title: 'Fles',
      alt: 'MAUYI op de sprayflacon van ' + product,
    })
  if (!Object.prototype.hasOwnProperty.call(available, name)) return images
  const options = available[name]
  if (options.includes('licht'))
    images.push({
      src: '/atelier/' + name + '-licht.webp',
      title: 'In het licht',
      alt: 'Ontwerp van ' + product + ' in het licht',
    })
  if (options.includes('detail'))
    images.push({
      src: '/atelier/' + name + '-detail.webp',
      title: group ? 'Samen' : 'Detail',
      alt: group ? 'De producten van ' + product + ' samen' : 'Detail van het verpakkingsontwerp voor ' + product,
    })
  if (options.includes('etiket'))
    images.push({
      src: '/labels/' + name + '.svg',
      title: 'Etiket',
      alt: 'Ontwerp voor de voorzijde van het etiket van ' + product,
    })
  return images
}
