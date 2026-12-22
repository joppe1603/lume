import { pictureSrc } from './beeld'
import store from './studio-store.json'
import manifest from './atelier.json'
import studio from './studio.json'

// A partial batch is valid. Only expose files present at build time.
// The lookup key comes from the controlled product picture, never a query parameter.
const available: Record<string, readonly string[]> = manifest
const paired = new Set(studio)

function pictureKey(photo: string) {
  return /^\/ontwerpen\/([a-z0-9][a-z0-9-]*)\.webp$/.exec(photo)?.[1]
}

// Only add a key to studio.json after both MAUYI sides have been checked.
// The key includes any -vN suffix so a different size or shade never inherits a photo.
export function studioViews(photo: string, product: string) {
  const key = pictureKey(photo)
  if (!key) return []
  if (!paired.has(key)) {
    const items: Record<string,string[]> = store
    const views = key.startsWith('cc-stick-ceramiden')
      ? ['Met doosje', 'Achterkant doosje', 'Losse stick']
      : /^(concealer|foundation-peptiden|mascara|matte-lippenstift)(-v[0-9]+)?$/.test(key)
        ? ['Voorzijde', 'Achterkant doosje', 'Doosje']
        : key === 'dagcreme-v3' ? ['Met doosje', 'Achterzijde', 'Pompflacon']
        : ['Voorzijde', 'Achterzijde', 'Verpakking']
    return (items[key] ?? []).map((_, index) => ({
      src: '/productfotos/' + key + '/' + index + '.jpg',
      title: views[index],
      alt: product + ' met MAUYI-etiket · ' + views[index].toLowerCase(),
      studio: true as const,
    }))
  }
  return [
    {
      src: '/zelf/' + key + '-voorzijde.jpg',
      title: 'Voorzijde',
      alt: 'Voorzijde van MAUYI ' + product + ' met het merk en de productnaam',
      studio: true as const,
    },
    {
      src: '/zelf/' + key + '-achterzijde.jpg',
      title: 'Achterzijde',
      alt: 'Achterzijde van MAUYI ' + product + ' met de productinformatie',
      studio: true as const,
    },
  ]
}

export function designViews(photo: string, product: string, group = false) {
  const name = pictureKey(photo)
  if (!name) return []
  const images: { src: string; title: string; alt: string }[] = []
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

// Search and saved items use the same selected pack as the product gallery.
export function catalogPicture(photo: string) {
  return studioViews(photo, '')[0]?.src ?? pictureSrc(photo)
}
