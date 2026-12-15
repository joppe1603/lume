export const JELLY_URL = '/products/jelly-serum'
export const JELLY_PRICE = 52
export const JELLY_HALF = JELLY_PRICE / 2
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
    half: total / 2,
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
    sales
      ? {
          q: 'Kan ik in twee delen betalen?',
          a: 'Ja. Je betaalt steeds de helft. Dat is €26 voor één serum, €47 voor het duo en €66 voor het trio. Bij de set met één serum, reinigingsmelk en dagcrème is het €55. De eerste helft betaal je bij je bestelling. Na levering ontvang je een betaallink voor de rest. Je kunt ook alles in één keer betalen.',
        }
      : {
          q: 'Wanneer kan ik het serum bestellen?',
          a: 'De verkoopdatum is nog niet bekend. Laat je e-mailadres achter als je één bericht wilt zodra de verkoop begint. Je reserveert daarmee geen flacon.',
        },
    {
      q: 'Hoe werkt het duo?',
      a: 'Je krijgt twee apart verpakte flacons van 30 ml in één pakket voor €94. Dat is €47 per flacon en €10 minder dan twee losse flacons van €52. Eén persoon bestelt en betaalt. We bezorgen beide flacons op hetzelfde adres in Nederland.',
    },
    {
      q: 'Hoeveel kost het trio?',
      a: 'Drie apart verpakte serums kosten samen €132. Dat is €44 per flacon en €24 minder dan drie losse flacons. Eén persoon betaalt en ontvangt het pakket op één Nederlands adres.',
    },
    {
      q: 'Moet ik de hele routine kiezen?',
      a: 'Nee. Gebruik gerust de reiniger en crème die je al hebt. Een reinigingsmelk van 190 ml kost €26 extra en een dagcrème van 50 ml €36. Voeg je ze allebei toe, dan betaal je €58 extra. Ook bij twee of drie serums krijg je van elk extra product één exemplaar.',
    },
    {
      q: 'Waar past het serum in mijn routine?',
      a: 'Na het reinigen en vóór je gezichtscrème. Verdeel met je vingertoppen een dunne laag over je gezicht. Gebruik je het ’s ochtends, sluit dan af met zonbescherming.',
    },
    {
      q: 'Zit er parfum of alcohol in?',
      a: 'Ja, de gel bevat alcohol, parfum en patchoeli-olie. Als je geurstoffen vermijdt, past een parfumvrij serum beter bij je.',
    },
    {
      q: 'Wat krijg ik voor €52?',
      a: 'Je krijgt een glazen pipetflacon van 30 ml in een kartonnen doosje. De prijs is inclusief btw en standaardbezorging in Nederland. Het serum wordt gemaakt in Letland.',
    },
    {
      q: 'Hoe lang duurt de bezorging?',
      a: 'Zodra je betaling binnen is, geven we de bestelling door aan onze producent. Reken vanaf dat moment op ongeveer zes werkdagen voor de verwerking en bezorging. We mailen je de verzendgegevens.',
    },
    {
      q: 'Hoe meld ik een retour aan?',
      a: 'Mail binnen 14 dagen na ontvangst je naam en bestelnummer naar hallo@mauyi.nl. We sturen je het retouradres. Laat een eventuele hygiëneverzegeling intact. Bij een gewone retour betaal je de terugzending zelf.',
    },
  ]
}
