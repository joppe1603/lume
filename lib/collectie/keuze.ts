import { designFile } from './beeld'
import {
  bySlug,
  collectionPreview,
  departments,
  installed,
  productUrl,
  readyChoices,
  type MatchingLink,
} from './index'
import { detailLabel } from './advies'
import priceMap from './keuzeprijzen.json'

const prices: Record<string, { price: number; size: string }> = priceMap

// The third value, when present, is an exact display label on the chosen product.
// All recommendations lead to information. Selecting an answer never changes a cart.
type Answer = [slug: string, label: string, variant?: string]
type Branch = [id: string, label: string, question: string, answers: Answer[]]
const choices: Record<string, Branch[]> = {
  gezicht: [
    [
      'reinigen',
      'Reinigen',
      'Waarmee was je het liefst je gezicht?',
      [
        ['reinigingsmelk', 'Een zachte melk'],
        ['olie-naar-melk', 'Een olie die met water melk wordt'],
        ['reinigingsschuim', 'Luchtig schuim'],
        ['reinigingsmousse', 'Een volle mousse'],
        ['reinigingsgel-onzuivere-huid', 'Een gel voor de onzuivere huid'],
        ['clarifying-gel', 'Een afspoelbare gel'],
        ['gezicht-lichaam-reiniger', 'Eén reiniger voor gezicht en lichaam'],
      ],
    ],
    [
      'make-up',
      'Make-up afhalen',
      'Hoe wil je make-up verwijderen?',
      [
        ['micellair-water', 'Plaatselijk met een wattenschijfje'],
        ['tweefasen-makeup-remover', 'Met een combinatie van olie en water'],
        ['glow-face-wash', 'Na het afhalen nog even mijn gezicht wassen'],
      ],
    ],
    [
      'toner',
      'Toner of mist',
      'Wat gebruik je na het reinigen?',
      [
        ['hydraterende-toner', 'Een waterige laag vóór mijn serum'],
        ['gezichtsmist-prebiotica', 'Een fijne spray'],
        ['zuiverende-toner', 'Een zuiverende toner'],
        ['glycolzuur-toner', 'Een toner met glycolzuur'],
      ],
    ],
    [
      'serum',
      'Serum of gel',
      'Wat zoek je voor onder je crème?',
      [
        ['hydraterend-serum', 'Een vloeibaar hydraterend serum'],
        ['peptidenserum', 'Een serum met peptiden'],
        ['vitamine-c-serum', 'Een serum met vitamine C'],
        ['jelly-serum', 'Een gel met hyaluronzuur en prebiotica'],
        ['niacinamide-exosomen-serum', 'Niacinamide als aparte stap'],
        ['glow-serum', 'Glow Serum'],
        ['teintserum', 'Een serum voor mijn teint'],
        ['retinol-alternatief-serum', 'Een alternatief voor retinol'],
      ],
    ],
    [
      'textuur',
      'Een bepaalde formule',
      'Welk ingrediënt of formaat zoek je?',
      [
        ['cafeine-stick', 'Cafeïne in een stick'],
        ['cafeine-gel', 'Cafeïne in een gel'],
        ['centella-pdrn-serum', 'Centella en PDRN'],
        ['ginkgo-gel', 'Ginkgo in een gel'],
        ['hyaluron-gel', 'Hyalurongel uit de hydratatielijn'],
        ['kojinezuur-plaatselijk', 'Kojinezuur voor plaatselijk gebruik'],
      ],
    ],
    [
      'overdag',
      'Voor overdag',
      'Wat wil je ’s ochtends aanbrengen?',
      [
        ['dagcreme', 'Een dagcrème met aloë vera en jojobaolie'],
        ['lichte-dagcreme', 'Een lichte laag onder mijn make-up'],
        ['lichte-gezichtscreme', 'Een crème voor een onzuivere huid'],
        ['rijke-dagverzorging', 'Dagverzorging voor de rijpere huid'],
        ['gezichtscreme-zonder-parfum', 'Dagcrème zonder parfum'],
        ['gezichtscreme-hyaluronzuur', 'Een crème met hyaluronzuur'],
        ['kojinezuur-gezichtscreme', 'Een crème met kojinezuur'],
      ],
    ],
    [
      'nacht',
      'Voor de avond',
      'Hoe sluit je je avond af?',
      [
        ['ceramiden-nachtcreme', 'Met een crème met ceramiden'],
        ['nachtcreme-zonder-parfum', 'Met een parfumvrije nachtcrème'],
        ['nachtverzorging', 'Met nachtverzorging voor de rijpere huid'],
        ['peptidencreme', 'Met dezelfde crème als in de ochtend'],
        ['retinol-alternatief-creme', 'Met een retinolalternatief in een crème'],
        ['rijke-creme-zonder-parfum', 'Met een volle crème zonder parfum'],
      ],
    ],
    [
      'olie',
      'Olie of gel',
      'Welke textuur spreekt je aan?',
      [
        ['gezichtsolie', 'Een multifunctionele olie'],
        ['voedende-gezichtsolie', 'Een glanzende laag over mijn crème'],
        ['zachte-gezichtsolie', 'Een kleine flacon voor de avond'],
        ['olieserum-retinol-alternatief', 'Een serum op oliebasis'],
        ['gezichtsgel-zink', 'Een gel met zink'],
        ['gelcreme-niacinamide', 'Een gelcrème met niacinamide'],
        ['olievrije-gezichtsgel', 'Een gel met hyaluronaat'],
      ],
    ],
    [
      'ogen',
      'Rond je ogen',
      'Welke stap wil je toevoegen?',
      [
        ['oogcreme-peptiden', 'Een crème met peptiden'],
        ['oogserum-retinol-alternatief', 'Een serum met retinolalternatief'],
        ['oogcreme-mannen', 'Een 3-in-1 oogcrème'],
        ['zachte-oogcreme', 'Een zachte oogcrème'],
        ['glow-oogcreme', 'Een crème voor onder concealer'],
        ['gladmakende-oogcreme', 'De oogcrème uit de set Ogen en gezicht'],
      ],
    ],
    [
      'patches',
      'Patches en lipverzorging',
      'Waar wil je even tijd voor nemen?',
      [
        ['oogpatches-cafeine-vitamine-c', 'Oogpatches met cafeïne en vitamine C'],
        ['hydrogel-oogpatches', 'Hydrogelpatches voor onder de ogen'],
        ['frisse-oogpatches', 'Een paar verfrissende patches'],
        ['lipmasker-hyaluronzuur', 'Een lipmasker met hyaluronzuur'],
      ],
    ],
    [
      'masker',
      'Masker, scrub of peeling',
      'Welke vorm past bij je?',
      [
        ['kleimasker', 'Een masker met klei'],
        ['gezicht-hand-scrub', 'Een scrub voor gezicht en handen'],
        ['vulkanische-scrub', 'Een scrub voor gezicht en lichaam'],
        ['aha-peeling', 'Een peeling met AHA'],
      ],
    ],
  ],
  haar: [
    [
      'krullen',
      'Voor mijn krullen',
      'Wat mis je op je wasdag?',
      [
        ['krullenshampoo', 'Shampoo voor mijn krullen'],
        ['krullenverzorging-3-in-1', 'Een masker of conditioner'],
        ['krullenmist', 'Een spray om mee te stylen'],
        ['krullen-set', 'Alle drie de stappen'],
      ],
    ],
    [
      'wassen',
      'Wassen',
      'Wat past bij jouw douche?',
      [
        ['keratine-shampoo', 'Shampoo met keratine'],
        ['hydraterende-shampoo', 'Een hydraterende shampoo'],
        ['glansshampoo-vetiver', 'Shampoo met vetivergeur'],
        ['haar-en-bodywash', 'Eén fles voor haar en lichaam'],
        ['babyshampoo', 'Shampoo voor mijn baby'],
      ],
    ],
    [
      'lengtes',
      'Lengtes en punten',
      'Wat wil je na je shampoo gebruiken?',
      [
        ['keratine-conditioner', 'Een conditioner met keratine'],
        ['keratine-haarmasker', 'Een haarmasker met keratine'],
        ['keratine-leave-in', 'Een keratinemist die ik laat zitten'],
        ['leave-in-conditioner', 'Een leave-in conditioner'],
        ['glansconditioner-vetiver', 'Een conditioner met vetiver'],
        ['citrus-conditioner', 'Een frisse citrusgeur'],
      ],
    ],
    [
      'hoofdhuid',
      'Hoofdhuid',
      'Welke vorm zoek je voor je hoofdhuid?',
      [
        ['shampoo-gevoelige-hoofdhuid', 'Een shampoo voor de gevoelige hoofdhuid'],
        ['hoofdhuid-scrub', 'Een scrub met rozemarijn en munt'],
        ['hoofdhuid-serum', 'Een vloeibare exfoliant'],
        ['rozemarijn-haarolie', 'Een olie met rozemarijn'],
      ],
    ],
    [
      'styling',
      'Styling en baard',
      'Wat wil je doen?',
      [
        ['flexibele-haargel', 'Mijn haar met gel in model brengen'],
        ['haarspray', 'Mijn kapsel afwerken met een spray'],
        ['droogshampoo', 'Een wasbeurt uitstellen'],
        ['baardolie', 'Mijn baard verzorgen'],
      ],
    ],
  ],
  lichaam: [
    [
      'douche',
      'Onder de douche',
      'Wat wil je wassen?',
      [
        ['hand-en-bodywash', 'Handen en lichaam'],
        ['haar-en-bodywash', 'Haar en lichaam'],
        ['gezicht-lichaam-reiniger', 'Gezicht en lichaam'],
      ],
    ],
    [
      'verzorgen',
      'Na het douchen',
      'Wat wil je aanbrengen?',
      [
        ['lichaamsserum', 'Een vloeibaar bodyserum'],
        ['omega-lichaamsolie', 'Een lichaamsolie'],
        ['bodycreme-gevoelige-huid', 'Een crème voor de gevoelige huid'],
        ['bodycreme-ureum-panthenol', 'Een crème met panthenol'],
        ['deodorant-roller', 'Een deodorantroller'],
      ],
    ],
    [
      'handen',
      'Voor mijn handen',
      'Welke geur zoek je in je handcrème?',
      [
        ['handcreme', 'Kruiden en sandelhout', 'Kruiden en sandelhout'],
        ['handcreme', 'Amber en leer', 'Amber en leer'],
      ],
    ],
    [
      'bad',
      'Voor in bad',
      'Wat doe je graag in bad?',
      [
        ['badzout', 'Mineraal badzout'],
        ['bruisbal', 'Een bruisbal'],
        ['bruisballen-trio', 'Een andere geur per badmoment'],
      ],
    ],
    [
      'baby',
      'Voor mijn baby',
      'Waar zoek je iets voor?',
      [
        ['baby-wasgel', 'Wassen met een gel'],
        ['baby-wasschuim', 'Wassen met schuim'],
        ['babyshampoo', 'Haartjes wassen'],
        ['baby-bodylotion', 'Verzorgen na het afdrogen'],
      ],
    ],
  ],
  'make-up': [
    [
      'basis',
      'Mijn basismake-up',
      'Waar wil je dekking?',
      [
        ['foundation-peptiden', 'Op mijn hele gezicht'],
        ['concealer', 'Alleen op bepaalde plekjes'],
        ['cc-stick-ceramiden', 'Waar ik met een stick bijwerk'],
      ],
    ],
    [
      'accent',
      'Lippen of wimpers',
      'Welk accent kies je?',
      [
        ['mascara', 'Mijn wimpers'],
        ['matte-lippenstift', 'Een gedempte rozetint', 'Dusty Rose'],
        ['matte-lippenstift', 'Een warme nudetint', 'Terracotta Nude'],
      ],
    ],
  ],
  sets: [
    [
      'haar',
      'Een wasdag',
      'Wat staat er op het verlanglijstje?',
      [
        ['krullen-set', 'Een routine voor krullen'],
        ['keratine-set', 'Drie producten met keratine'],
        ['hoofdhuid-haar-set', 'Vier stappen van hoofdhuid tot punt'],
      ],
    ],
    [
      'bad',
      'Bad en douche',
      'Welke sfeer past bij het cadeau?',
      [
        ['warm-spices-set', 'Kruiden en lichaamsolie'],
        ['amber-gourmand-set', 'Patchoeli en vanille'],
        ['fresh-escape-set', 'Grapefruit en munt'],
        ['forest-badset', 'Mos en lavendel'],
        ['bruisballen-trio', 'Drie verschillende bruisballen'],
      ],
    ],
    [
      'twee',
      'Twee gezichtsproducten',
      'Wat wil je samen geven?',
      [
        ['peptiden-duo', 'Peptidenserum en dagcrème'],
        ['teint-duo', 'Vitamine C-serum en teintserum'],
        ['hydratatie-duo', 'Een gel en een serum'],
      ],
    ],
    [
      'reinigen',
      'Een set met reiniger',
      'Hoe begint deze routine?',
      [
        ['clear-complexion-set', 'Een reinigingsgel'],
        ['timeless-radiance-set', 'Een tweefasenremover'],
        ['evening-glow-set', 'Een mousse voor de avond'],
        ['glow-trio', 'Reinigingsmelk'],
        ['daily-radiance-set', 'Een reinigingsschuim'],
        ['hydratatie-set', 'Een olie die melk wordt'],
      ],
    ],
    [
      'extra',
      'Een set met een extra stap',
      'Wat hoort er zeker bij?',
      [
        ['peptiden-cadeauset', 'Een oogcrème met peptiden'],
        ['verzorging-trio', 'Een 3-in-1 oogcrème'],
        ['deep-moisture-set', 'Een gel en rijke crème'],
        ['renewal-set', 'Een AHA-peeling'],
        ['oog-en-gezicht-set', 'Een crème voor de oogcontour en een dagcrème'],
      ],
    ],
  ],
  huis: [
    [
      'kaars',
      'Geurkaarsen',
      'Welke geur wil je in huis?',
      [
        ['geurkaars-sojawas', 'Een groene mosgeur', 'Mos'],
        ['geurkaars-sojawas', 'Veldbloemen', 'Veldbloemen'],
        ['geurkaars-sojawas', 'Lavendel', 'Lavendel'],
        ['geurkaars-sojawas', 'Bloeiende heide', 'Heide'],
      ],
    ],
    [
      'cadeau',
      'Een kaars in een set',
      'Wat mag er bij de kaars?',
      [
        ['forest-badset', 'Badzout met lavendel'],
        ['fresh-escape-set', 'Een bruisbal met eucalyptus en munt'],
      ],
    ],
  ],
  minis: [
    [
      'gezicht',
      'Mijn toilettas',
      'Welke gezichtsverzorging wil je meenemen?',
      [
        ['mini-olie-naar-melk', 'Reinigingsolie'],
        ['mini-peptidencreme', 'Eén crème voor dag en nacht'],
        ['mini-nachtcreme', 'Een nachtcrème met ceramiden'],
      ],
    ],
    [
      'serum',
      'Een serum proberen',
      'Welk serum wil je leren kennen?',
      [
        ['mini-peptidenserum', 'Peptiden'],
        ['mini-teintserum', 'Teintserum'],
        ['mini-glow-serum', 'Glow Serum'],
        ['mini-vitamine-c', 'Vitamine C'],
      ],
    ],
    [
      'haar',
      'Mijn sporttas',
      'Wat heb je na het sporten nodig?',
      [
        ['mini-keratine-shampoo', 'Een zakje shampoo'],
        ['mini-keratine-conditioner', 'Een conditioner'],
        ['mini-keratine-masker', 'Een haarmasker'],
      ],
    ],
  ],
}
export type Suggestion = {
  label: string
  slug: string
  image: string
  name: string
  href: string
  note: string
  detail: string
  match?: MatchingLink
  action: string
  guide?: 'products' | 'advice'
}
function result([slug, label, variant]: Answer): Suggestion {
  const product = bySlug.get(slug)
  if (!product) throw new Error('Onbekend product in keuzehulp ' + slug)
  const options = readyChoices(product)
  const selected = variant ? options.find((o) => o.label === variant) : undefined
  if (variant && !selected) throw new Error('Onbekende variant in keuzehulp ' + slug)
  // Match the exact shade or scent, or show the range of published options.
  // A product-specific template says nothing about whether an item is for sale.
  const offered = (selected ? [selected] : options).filter(o => Object.hasOwn(prices, o.id))
  const amounts = offered.map(o => prices[o.id].price)
  const low = Math.min(...amounts)
  const high = Math.max(...amounts)
  const guide = amounts.length ? undefined : product.group === 'sets' ? 'products' : 'advice'
  const labelForAction = offered.length < 2 ? 'Bekijk product'
    : product.group === 'make-up' ? 'Kies je tint'
    : product.group === 'huis' ? 'Kies je geur'
    : 'Kies uitvoering'
  const action = guide
    ? guide === 'products' ? 'Bekijk de losse producten' : 'Bekijk de gids'
    : labelForAction + ' · ' + (low === high ? '€' + low : '€' + low + ' – €' + high)
  const choice = selected ?? (offered.length === 1 ? offered[0] : undefined)
  const match = choice?.also.find(
    (link) => link.style === 'large' || link.style === 'box' || link.style === 'scent',
  )
  return {
    label,
    slug,
    image: installed[slug]?.image ?? designFile(product, selected?.id ?? offered[0]?.id),
    name: product.name,
    href: productUrl(product) + (selected ? '?variant=' + encodeURIComponent(selected.id) : ''),
    detail: [selected?.label, (selected && prices[selected.id]?.size) || selected?.size || detailLabel(product)].filter(Boolean).join(' · '),
    note: product.intro,
    action,
    guide,
    ...(match ? { match } : {}),
  }
}
export function decisionTree() {
  if (!collectionPreview) return []
  return departments.map((g) => ({
    slug: g.slug,
    label: g.name,
    image: g.photo,
    aims: choices[g.slug].map(([id, label, question, options]) => ({
      id,
      label,
      question,
      options: options.map(result),
    })),
  }))
}
export type Tree = ReturnType<typeof decisionTree>
