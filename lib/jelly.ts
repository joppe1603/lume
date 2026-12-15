export const JELLY_URL = '/products/jelly-serum'
export const JELLY_PRICE = 52
export const JELLY_DUO = 94
export const JELLY_TRIO = 132
export const JELLY_SAVING = JELLY_PRICE * 2 - JELLY_DUO
export const PACKS = ['single', 'duo', 'trio'] as const
export const COMPANIONS = ['milk', 'cream'] as const
export const ROUTINE_DISCOUNT = 4
export const PRODUCTS = {
  milk: {
    name: 'Reinigingsmelk',
    step: 'Vóór je serum',
    price: 26,
    ml: 190,
    image: '/jelly/reinigingsmelk.webp',
    path: '/products/reinigingsmelk',
  },
  cream: {
    name: 'Dagcrème',
    step: 'Na je serum',
    price: 36,
    ml: 50,
    image: '/jelly/dagcreme-pomp.webp',
    path: '/products/dagcreme',
  },
} as const
export type JellyPack = (typeof PACKS)[number]
export type Companion = (typeof COMPANIONS)[number]
export type JellyExtras = 'none' | Companion | 'both'

export function readSelection(set: unknown, extra: unknown) {
  const pack: JellyPack = set === 'trio' || set === 'duo' ? set : 'single'
  const extras: JellyExtras = extra === 'both' || extra === 'milk' || extra === 'cream' ? extra : 'none'
  return { pack, extras }
}

export function swapExtra(extras: JellyExtras, which: Companion): JellyExtras {
  if (extras === 'both') return which === 'milk' ? 'cream' : 'milk'
  return extras === which ? 'none' : extras === 'none' ? which : 'both'
}

export function companionPath(which: Companion, pack: JellyPack, extras: JellyExtras) {
  const base = PRODUCTS[which].path
  if (pack === 'single' && extras === 'none') return base
  const params = new URLSearchParams()
  if (pack !== 'single') params.set('set', pack)
  if (extras !== 'none') params.set('extra', extras)
  return base + '?' + params.toString()
}

export function pairedWith(which: Companion, extras: JellyExtras): JellyExtras {
  return extras === 'none' || extras === which ? which : 'both'
}

export function selectionPath(pack: JellyPack, extras: JellyExtras, via?: string) {
  const query = new URLSearchParams()
  if (pack !== 'single') query.set('set', pack)
  if (extras !== 'none') query.set('extra', extras)
  if (via) query.set('via', via)
  return JELLY_URL + (query.toString() ? '?' + query.toString() : '')
}

export function jellyOffer(pack: JellyPack, extras: JellyExtras = 'none') {
  const duo = pack === 'duo'
  const trio = pack === 'trio'
  const quantity = trio ? 3 : duo ? 2 : 1
  const serum = trio ? JELLY_TRIO : duo ? JELLY_DUO : JELLY_PRICE
  const volume = quantity > 1 ? quantity + ' × 30 ml' : '30 ml'
  const perMl = (serum / (quantity * 30)).toFixed(2).replace('.', ',')
  const selected = COMPANIONS.filter((item) => extras === 'both' || extras === item)
  const retail = selected.reduce((amount, item) => amount + PRODUCTS[item].price, 0)
  const extraCost = retail - (extras === 'both' ? ROUTINE_DISCOUNT : 0)
  const total = serum + extraCost
  const saving = quantity * JELLY_PRICE + retail - total
  const bottles = quantity === 1 ? '1 flacon' : quantity + ' flacons'
  const contents = [quantity + ' × Jelly Serum', ...selected.map((item) => PRODUCTS[item].name)].join(' + ')
  const label = extras === 'none' ? volume : bottles + (extras === 'both' ? ' + 2 extra’s' : ' + 1 extra')
  const image =
    extras === 'both' && quantity === 1
      ? '/jelly/routine-set.webp'
      : quantity > 1
        ? '/jelly/' + pack + '.webp'
        : '/jelly/flacon-en-doos.webp'
  return {
    pack,
    extras,
    selected,
    duo,
    trio,
    quantity,
    total,
    serum,
    unit: serum / quantity,
    saving,
    volume,
    perMl,
    bottles,
    contents,
    label,
    image,
    extraCost,
  }
}
export const JELLY_PRICE_PER_ML = (JELLY_PRICE / 30).toFixed(2).replace('.', ',')
export const JELLY_INCI =
  'Aqua/Water, Alcohol, Glycerin, Sodium PCA, Cellulose Gum, Algin, Lactobacillus Ferment Lysate, Parfum/Fragrance, Sodium Phytate, Potassium Sorbate, Sodium Benzoate, Hydrolyzed Hyaluronic Acid, Sodium Hyaluronate, Pogostemon Cablin Oil'

export const jellyGuides = [
  {
    slug: 'hyaluronzuur-serum-gids',
    name: 'Wat doet hyaluronzuur?',
    image: '/jelly/gel.webp',
    topic: 'Ingrediënten',
  },
  {
    slug: 'huidverzorging-routine-ochtend-avond',
    name: 'Wanneer gebruik je een serum?',
    image: '/jelly/ritueel.webp',
    topic: 'Routine',
  },
  {
    slug: 'huidbarriere-herstellen',
    name: 'Hoe verzorg je een droge huid?',
    image: '/journal-barriere.jpg',
    topic: 'Huidverzorging',
  },
]

export function jellyFaq(sales: boolean) {
  return [
    {
      q: 'Wanneer gebruik ik het serum?',
      a: 'Na het reinigen en vóór je crème. Verdeel een dun laagje over je gezicht.',
    },
    { q: 'Zit er parfum in?', a: 'Ja. De gel bevat parfum, alcohol en patchoeli-olie.' },
    {
      q: 'Hoe betaal ik?',
      a: sales
        ? 'Je betaalt in één keer met iDEAL of achteraf via Billink. Billink beoordeelt je aanvraag.'
        : 'De kassa is tijdelijk gesloten.',
    },
    {
      q: 'Wanneer komt mijn pakket?',
      a: 'Selfnamed verstuurt vanuit Letland. Reken op circa zes werkdagen vanaf verwerking, uiterlijk 30 dagen na je aankoop.',
    },
    {
      q: 'Kan ik retourneren?',
      a: 'Je hebt 14 dagen na ontvangst om te herroepen en daarna 14 dagen om terug te sturen naar Clamz in Nederland. Bij een gewone retour betaal je de porto.',
    },
  ]
}
