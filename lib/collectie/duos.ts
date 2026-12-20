import { bySlug, productUrl } from './index'
import { designFile } from './beeld'
import { studioViews } from './atelier'
import { productData } from './productdata'
import type { LiveCatalog } from '@/lib/live-catalog'
import registered from './keuzeprijzen.json'

type Pair = {
  slug: string
  category: 'Gezicht' | 'Haar' | 'Lichaam'
  title: string
  text: string
  first: string
  second: string
  // Checkout accepts the configured extra in one direction only.
  base: 'first' | 'second'
  compare: string
  label: string
}

export const pairs: Pair[] = [
  {
    slug: 'olie-en-creme', category: 'Gezicht', title: 'Van olie naar dagcrème',
    text: 'Masseer de reinigingsolie in, voeg water toe en spoel de melk af. Verdeel daarna de parfumvrije dagcrème.',
    first: 'olie-naar-melk', second: 'gezichtscreme-zonder-parfum', base: 'first',
    compare: '/shop/gezicht/zonder-parfum', label: 'Andere crèmes zonder parfum',
  },
  {
    slug: 'krullen', category: 'Haar', title: 'Een wasdag voor krullen',
    text: 'Was je haar met de krullenshampoo. Gebruik de 3-in-1 daarna als conditioner, masker of leave-in.',
    first: 'krullenshampoo', second: 'krullenverzorging-3-in-1', base: 'first',
    compare: '/shop/haar/krullen', label: 'Bekijk alle krullenproducten',
  },
  {
    slug: 'niacinamide', category: 'Gezicht', title: 'Schuim en gelcrème',
    text: 'Spoel het reinigingsschuim goed af. De lichte gelcrème bevat al niacinamide, dus een apart niacinamideserum kun je overslaan.',
    first: 'reinigingsschuim', second: 'gelcreme-niacinamide', base: 'second',
    compare: '/shop/gezicht/niacinamide', label: 'Serum en gelcrème vergelijken',
  },
  {
    slug: 'na-het-douchen', category: 'Lichaam', title: 'Onder en na de douche',
    text: 'De reiniger met vanillegeur gebruik je op gezicht en lichaam. Dep je huid droog en verdeel de bodycrème met jasmijngeur over je lichaam.',
    first: 'gezicht-lichaam-reiniger', second: 'bodycreme-gevoelige-huid', base: 'first',
    compare: '/shop/lichaam/bodycreme-en-olie', label: 'Kies een andere textuur',
  },
  {
    slug: 'hyaluronzuur', category: 'Gezicht', title: 'Toner en hyalurongel',
    text: 'Gebruik de toner na het reinigen. Verdeel daarna een dun laagje gel en eindig met je eigen crème.',
    first: 'hydraterende-toner', second: 'hyaluron-gel', base: 'second',
    compare: '/hyaluronzuur-serum', label: 'Vergelijk formules met hyaluronzuur',
  },
  {
    slug: 'keratine', category: 'Haar', title: 'Keratine voor de wasdag',
    text: 'Spoel de shampoo uit. Verdeel de conditioner door je lengtes en punten en spoel die na één tot twee minuten uit.',
    first: 'keratine-shampoo', second: 'keratine-conditioner', base: 'first',
    compare: '/shop/haar/keratine', label: 'Bekijk ook de kleine formaten',
  },
  {
    slug: 'avond', category: 'Gezicht', title: 'Reinigingsmelk en nachtcrème',
    text: 'Spoel de reinigingsmelk af en dep je gezicht droog. Verdeel de nachtcrème met ceramiden als laatste laag over je huid.',
    first: 'reinigingsmelk', second: 'ceramiden-nachtcreme', base: 'second',
    compare: '/routine/avond', label: 'Bekijk de avondroutine',
  },
  {
    slug: 'peptiden', category: 'Gezicht', title: 'Peptiden voor gezicht en ogen',
    text: 'Breng het serum aan op je gezicht. Gebruik de oogcrème apart langs je oogcontour en eindig met je eigen gezichtscrème.',
    first: 'peptidenserum', second: 'oogcreme-peptiden', base: 'first',
    compare: '/shop/gezicht/peptiden', label: 'Vergelijk alle peptidenproducten',
  },
]
const catalog: Record<string, {extra: string | null; price: number; size: string}> = registered

function article(slug: string, sales: LiveCatalog) {
  const product = bySlug.get(slug)
  if (!product || product.options.filter(o => !o.incomplete).length !== 1) return
  const { initialId: id, schema } = productData(product, sales)
  if (!id || !schema || !Object.hasOwn(catalog, id)) return
  const listing = sales.preview[id]
  const photo = studioViews(designFile(product, id), product.name)[0]?.src
  if (!photo || !listing) return
  return { name: product.name, id, url: productUrl(product), size: listing.size, price: listing.price, photo }
}

// An unavailable or changed combination must not offer a bundled cart action.
export function pairFor(pair: Pair, sales: LiveCatalog) {
  const a = article(pair.first, sales)
  const b = article(pair.second, sales)
  if (!a || !b || a.id === b.id) return null
  const [main, extra] = pair.base === 'first' ? [a, b] : [b, a]
  if (sales.preview[main.id]?.extra !== extra.id || catalog[main.id].extra !== extra.id) return null
  return { ...pair, items: [a, b], main, extra, sum: a.price + b.price }
}
export type Duo = NonNullable<ReturnType<typeof pairFor>>
