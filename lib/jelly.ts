export const JELLY_URL = '/products/jelly-serum'
export const JELLY_PRICE = 52
export const JELLY_HALF = JELLY_PRICE / 2
export const JELLY_DUO = 94
export const JELLY_SAVING = JELLY_PRICE * 2 - JELLY_DUO
export type JellyPack = 'single' | 'duo'
export function jellyOffer(pack: JellyPack) {
  const duo = pack === 'duo'
  const total = duo ? JELLY_DUO : JELLY_PRICE
  const volume = duo ? '2 × 30 ml' : '30 ml'
  const perMl = (total / (duo ? 60 : 30)).toFixed(2).replace('.', ',')
  return { pack, duo, total, volume, perMl, half: total / 2 }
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
          a: 'Ja. Voor één flacon betaal je twee keer €26 en voor het duo twee keer €47. De eerste helft betaal je bij je bestelling. Na levering ontvang je een betaallink voor de rest. Je kunt ook alles in één keer betalen.',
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
