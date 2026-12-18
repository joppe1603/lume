import store from './studio-store.json'

export function campaignViews(photo: string, product: string) {
  const key = /^\/ontwerpen\/([a-z0-9-]+)\.webp$/.exec(photo)?.[1]
  if (!key || !Object.hasOwn(store, key)) return []
  return ['Aan zee', 'Avondlicht'].map((title, i) => ({
    title,
    src: '/kassa/wp-content/uploads/mauyi-editorial-26/' + key + '-' + i + '.webp',
    alt: product + (i ? ' op marmer in warm avondlicht' : ' op een stenen terras aan zee'),
    studio: true as const,
  }))
}
