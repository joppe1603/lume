import { collectionPreview, departments, productLinks, type Product } from './index'
import { campaignViews } from './campaign'
import { designFile } from './beeld'
import { hasOffer } from './store'

type LinkPair = [string, string]
type Shelf = {
  group: string
  slug: string
  label: string
  title: string
  heading: string
  intro: string
  compare: string
  choices: string[]
  questions: LinkPair[]
  links: LinkPair[]
}

// A curated shelf answers a buying question. In particular these aren't permutations
// of search filters, and unpublished label designs cannot enter the comparison.
const formats = [
  { shelf: 'serums', regular: 'vitamine-c-serum', mini: 'mini-vitamine-c', label: 'Vitamine C' },
  { shelf: 'serums', regular: 'peptidenserum', mini: 'mini-peptidenserum', label: 'Peptiden' },
  { shelf: 'serums', regular: 'glow-serum', mini: 'mini-glow-serum', label: 'Glow Serum' },
  { shelf: 'serums', regular: 'teintserum', mini: 'mini-teintserum', label: 'Teintserum' },
  { shelf: 'gezichtscremes', regular: 'peptidencreme', mini: 'mini-peptidencreme', label: 'Peptidencrème' },
  { shelf: 'gezichtscremes', regular: 'ceramiden-nachtcreme', mini: 'mini-nachtcreme', label: 'Nachtcrème' },
  { shelf: 'reiniging', regular: 'olie-naar-melk', mini: 'mini-olie-naar-melk', label: 'Olie-naar-melk' },
  { shelf: 'shampoo', regular: 'keratine-shampoo', mini: 'mini-keratine-shampoo', label: 'Keratineshampoo' },
  { shelf: 'conditioners', regular: 'keratine-conditioner', mini: 'mini-keratine-conditioner', label: 'Conditioner' },
  { shelf: 'conditioners', regular: 'keratine-haarmasker', mini: 'mini-keratine-masker', label: 'Haarmasker' },
]

const editorial: Shelf[] = [
  {
    group: 'gezicht', slug: 'serums', label: 'Serums',
    title: 'Gezichtsserums met hyaluronzuur, vitamine C of peptiden',
    heading: 'Gezichtsserums',
    intro: 'Gel of vloeibaar serum? Vergelijk hyaluronzuur, vitamine C, niacinamide en peptiden op textuur, ingrediënten en prijs per 100 ml.',
    compare: 'Twee serums voor onder je crème',
    choices: ['jelly-serum', 'vitamine-c-serum', 'niacinamide-exosomen-serum', 'peptidenserum', 'hydraterend-serum', 'hyaluron-gel', 'retinol-alternatief-serum', 'glow-serum', 'teintserum', 'centella-pdrn-serum', 'cafeine-gel', 'ginkgo-gel', 'olieserum-retinol-alternatief'],
    questions: [
      ['Welk serum met hyaluronzuur past onder mijn dagcrème?', 'Het Jelly Serum heeft een geltextuur en bevat parfum. Het Hydraterend serum is vloeibaarder en bevat ook betaïne. Beide bevatten een vorm van hyaluronzuur. Kies eerst de textuur die je prettig vindt.'],
      ['Wat is het verschil tussen de retinolalternatieven?', 'Het serum met Bidens pilosa bevat ook jojobaolie en hyaluronzuur. Het olieserum bevat bakuchiol en rozenbottelolie en is bedoeld als laatste stap in de avond. Bekijk de ingrediënten van de flacon die je kiest.'],
      ['Wanneer kies ik een mini?', 'Wil je eerst weten hoe het serum aanvoelt onder je eigen crème of make-up? Van het vitamine C-serum en peptidenserum is er ook een kleine verpakking. Vergelijk voor dagelijks gebruik de prijs per 100 ml.'],
    ],
    links: [['/journal/hyaluronzuur-serum-gids', 'Hyaluronzuur op je etiket'], ['/hyaluronzuur-serum', 'Acht formules met hyaluronzuur'], ['/shop/minis', 'Serums in reisformaat'], ['/shop/gezicht/gezichtscremes', 'Gezichtscrèmes']],
  },
  {
    group: 'gezicht', slug: 'gezichtscremes', label: 'Gezichtscrèmes',
    title: 'Gezichtscrèmes voor dag en nacht, ook zonder parfum',
    heading: 'Gezichtscrèmes',
    intro: 'Van een lichte gelcrème onder make-up tot een volle nachtcrème. Vergelijk dag- en nachtverzorging op textuur, inhoud en parfum.',
    compare: 'Dag en nacht zonder parfum',
    choices: ['gezichtscreme-zonder-parfum', 'nachtcreme-zonder-parfum', 'dagcreme', 'rijke-creme-zonder-parfum', 'ceramiden-nachtcreme', 'lichte-dagcreme', 'gelcreme-niacinamide', 'gezichtscreme-hyaluronzuur', 'peptidencreme', 'retinol-alternatief-creme', 'nachtverzorging', 'rijke-dagverzorging', 'lichte-gezichtscreme', 'gezichtsgel-zink', 'olievrije-gezichtsgel', 'kojinezuur-gezichtscreme'],
    questions: [
      ['Welke gezichtscrèmes zijn parfumvrij?', 'Kies voor overdag de gezichtscrème zonder parfum. Voor een vollere textuur is er de rijke crème zonder parfum. De parfumvrije nachtcrème bevat mangoboter en jojobaolie. Je kunt er twee tegelijk vergelijken.'],
      ['Kan ik dezelfde crème overdag en ’s avonds gebruiken?', 'De peptidencrème is bedoeld voor beide momenten. Staat er al een serum op je plank? Breng dat dan vóór de crème aan. Sluit je ochtendroutine af met zonbescherming.'],
    ],
    links: [['/routine/creme-kiezen', 'Een textuur kiezen'], ['/journal/huidbarriere-herstellen', 'Je huidbarrière en een droge huid'], ['/shop/gezicht/serums', 'Serums voor onder je crème']],
  },
  {
    group: 'gezicht', slug: 'reiniging', label: 'Gezichtsreiniging',
    title: 'Gezichtsreiniging met melk, olie, gel of schuim',
    heading: 'Gezichtsreiniging',
    intro: 'Spoel je graag af met water of gebruik je een wattenschijfje? Vergelijk reinigingsmelk, olie, schuim, micellair water en make-upremovers.',
    compare: 'Melk of olie als eerste stap?',
    choices: ['reinigingsmelk', 'olie-naar-melk', 'micellair-water', 'tweefasen-makeup-remover', 'reinigingsschuim', 'reinigingsgel-onzuivere-huid', 'glow-face-wash', 'clarifying-gel', 'gezicht-lichaam-reiniger'],
    questions: [
      ['Wat is het verschil tussen reinigingsmelk en een olie-naar-melk reiniger?', 'Reinigingsmelk komt al als een zachte emulsie uit de pomp. Olie-naar-melk verdeel je eerst als olie. Met een beetje water wordt de olie melkachtig. Beide spoel je af.'],
      ['Welke reiniger kan ik met een wattenschijfje gebruiken?', 'Micellair water is handig als je bijvoorbeeld alleen je oogmake-up wilt weghalen. Voor een combinatie van een olie- en waterlaag kies je de tweefasenremover. Schud de flacon voor je hem gebruikt.'],
    ],
    links: [['/routine/reinigen', 'Je reiniger kiezen'], ['/routine/avond', 'Je avondroutine'], ['/shop/gezicht/toners', 'Toners en gezichtsmist']],
  },
  {
    group: 'gezicht', slug: 'toners', label: 'Toners en mist',
    title: 'Toners en gezichtsmist voor na de reiniging',
    heading: 'Toners en gezichtsmist',
    intro: 'Zoek je een spray voor tussendoor of een toner voor na het reinigen? Bekijk het verschil tussen een nevel, een hydraterende toner en een exfoliant.',
    compare: 'Toner of fijne nevel?',
    choices: ['hydraterende-toner', 'gezichtsmist-prebiotica', 'zuiverende-toner', 'glycolzuur-toner'],
    questions: [
      ['Waar hoort toner in mijn routine?', 'Een toner gebruik je na de reiniging en voor je serum of crème. De gezichtsmist met prebiotica kun je ook over je make-up verstuiven. Een toner is een extra stap die je kunt overslaan.'],
      ['Hoe herken ik het verschil tussen deze toners?', 'De hydraterende toner bevat rozenwater en hyaluronzuur. In de zuiverende toner vind je salicylzuur. De toner met glycolzuur is een exfoliant voor de avond. Lees de gebruiksaanwijzing op de betreffende flacon.'],
    ],
    links: [['/journal/skincare-routine-volgorde', 'Welke laag eerst?'], ['/shop/gezicht/reiniging', 'Gezichtsreinigers'], ['/shop/gezicht/serums', 'Gezichtsserums']],
  },
  {
    group: 'gezicht', slug: 'gezichtsolie', label: 'Gezichtsolie',
    title: 'Gezichtsolie vergelijken met een olieserum',
    heading: 'Gezichtsolie en olieserum',
    intro: 'Een paar druppels door je crème of een apart olieserum met bakuchiol? Vergelijk de oliën, het gebruik en de prijs per flacon.',
    compare: 'Welke olie zit erin?',
    choices: ['gezichtsolie', 'olieserum-retinol-alternatief', 'voedende-gezichtsolie'],
    questions: [
      ['Welke gezichtsolie kan ik met mijn crème mengen?', 'De gezichtsolie met jojoba- en amandelolie kun je in je handpalm met je crème mengen. De voedende gezichtsolie bevat onder andere argan- en avocado-olie en is per druppel te doseren.'],
      ['Waarom staat bakuchiol alleen bij het olieserum?', 'Dat olieserum bevat bakuchiol en rozenbottelolie. De naam retinolalternatief wordt ook voor andere formules gebruikt. Het gezichtsserum uit die lijn bevat bijvoorbeeld een extract van Bidens pilosa.'],
    ],
    links: [['/journal/bakuchiol-vs-retinol', 'Bakuchiol en retinol vergelijken'], ['/routine/serum-of-olie', 'Serum of olie kiezen'], ['/shop/gezicht/gezichtscremes', 'Gezichtscrèmes']],
  },
  {
    group: 'gezicht', slug: 'oogverzorging', label: 'Oogverzorging',
    title: 'Oogcrème, oogserum en oogpatches vergelijken',
    heading: 'Oogverzorging',
    intro: 'Kies een oogcrème voor onder je concealer, een serum voor je oogcontour of hydrogelpatches per paar. Bekijk inhoud en prijs per verpakking.',
    compare: 'Oogcrème voor onder make-up of voor een droge oogcontour?',
    choices: ['glow-oogcreme', 'zachte-oogcreme', 'oogcreme-peptiden', 'gladmakende-oogcreme', 'oogcreme-mannen', 'oogserum-retinol-alternatief', 'oogpatches-cafeine-vitamine-c', 'hydrogel-oogpatches', 'frisse-oogpatches'],
    questions: [
      ['Hoe vergelijk ik de prijs van oogpatches?', 'Elke doos bevat zeven paar. Op de kaart staat de prijs per paar, zodat je direct ziet wat één keer gebruiken kost. Bij crème en serum staat de prijs per 100 ml.'],
      ['Welke oogverzorging past onder concealer?', 'De Glow oogcrème is bedoeld voor onder je concealer. Zoek je juist een crème met mangoboter voor de droge oogcontour? Kijk dan naar de zachte oogcrème.'],
    ],
    links: [['/routine/ogen', 'Crème of patches?'], ['/products/concealer', 'Concealertinten bekijken'], ['/shop/gezicht/reiniging', 'Oogmake-up verwijderen']],
  },
  {
    group: 'gezicht', slug: 'maskers-en-scrubs', label: 'Maskers en scrubs',
    title: 'Gezichtsmaskers, scrubs en een AHA-peeling',
    heading: 'Maskers, scrubs en peeling',
    intro: 'Klei die je laat zitten, een scrub met korrels of een vloeibare peeling. Vergelijk de toepassing voor je gezicht en de inhoud van elke verpakking.',
    compare: 'Een masker of een scrub?',
    choices: ['kleimasker', 'vulkanische-scrub', 'gezicht-hand-scrub', 'aha-peeling'],
    questions: [
      ['Wat is het verschil tussen de twee scrubs?', 'De scrub met vulkanisch zand is voor je gezicht en lichaam. De scrub met kojinezuur en vitamine E is voor gezicht en handen. Controleer op de verpakking voor welk gebied je het product gebruikt.'],
      ['Welke optie heeft geen scrubkorrels?', 'Een kleimasker laat je even zitten en spoel je daarna af. De AHA-peeling gebruikt melkzuur als exfoliant en is bedoeld voor de avond. Houd je aan de inwerktijd op de verpakking.'],
    ],
    links: [['/routine/masker-of-scrub', 'Zo kies je een masker of scrub'], ['/shop/gezicht/reiniging', 'Dagelijkse reiniging'], ['/shop/gezicht/toners', 'Toners bekijken']],
  },
  {
    group: 'haar', slug: 'shampoo', label: 'Shampoo',
    title: 'Shampoo voor krullen, volume of gevoelige hoofdhuid',
    heading: 'Shampoo',
    intro: 'Begin bij je wasdag. Kies een shampoo voor krullen, met keratine of voor een gevoelige hoofdhuid en vergelijk de geur, flacon en prijs per 100 ml.',
    compare: 'Krullen of keratine?',
    choices: ['krullenshampoo', 'keratine-shampoo', 'shampoo-gevoelige-hoofdhuid', 'hydraterende-shampoo', 'glansshampoo-vetiver', 'haar-en-bodywash'],
    questions: [
      ['Welke shampoo heeft een bijpassende conditioner?', 'Bij de glansshampoo met vetiver hoort een conditioner met dezelfde groene, houtachtige geur. In de keratinelijn kun je naast de shampoo kiezen uit een conditioner, een masker en een leave-in mist.'],
      ['Wat neem ik mee in mijn sporttas?', 'In de 2-in-1 haar- en douchegel zitten beide wasstappen in één fles. Wil je juist een kleine verpakking? De keratineshampoo is er ook als mini.'],
    ],
    links: [['/routine/haar-wassen', 'Je wasdag plannen'], ['/shop/haar/conditioners', 'Conditioners en haarmaskers'], ['/products/mini-keratine-shampoo', 'Keratineshampoo in reisformaat']],
  },
  {
    group: 'haar', slug: 'conditioners', label: 'Conditioners en maskers',
    title: 'Conditioner, leave-in of haarmasker vergelijken',
    heading: 'Conditioners en haarmaskers',
    intro: 'Hoeveel tijd heb je na het wassen? Vergelijk uitspoelbare conditioner, haarmaskers voor je punten en leave-in sprays die je in je haar laat.',
    compare: 'Uitspoelen of laten zitten?',
    choices: ['keratine-conditioner', 'keratine-leave-in', 'keratine-haarmasker', 'leave-in-conditioner', 'krullenverzorging-3-in-1', 'citrus-conditioner', 'glansconditioner-vetiver'],
    questions: [
      ['Wat is het verschil tussen keratineconditioner en de leave-in mist?', 'De conditioner verdeel je onder de douche over je lengtes en punten. Na één tot twee minuten spoel je hem uit. De mist verstuif je op vochtig haar en laat je zitten.'],
      ['Welke conditioner kan ik ook als haarmasker gebruiken?', 'De 3-in-1 krullenverzorging kun je onder meer als conditioner en als masker voor je punten gebruiken. In de keratinelijn hebben de conditioner en het masker elk een eigen verpakking.'],
    ],
    links: [['/routine/keratine', 'Alle stappen met keratine'], ['/routine/krullen', 'Een wasdag voor krullen'], ['/shop/haar/shampoo', 'Shampoos vergelijken']],
  },
  {
    group: 'haar', slug: 'hoofdhuid', label: 'Hoofdhuid',
    title: 'Hoofdhuidverzorging met olie, scrub, serum of shampoo',
    heading: 'Hoofdhuidverzorging',
    intro: 'Vergelijk een haarolie met rozemarijn, een scrub met fijne korrels en een vloeibaar hoofdhuidserum. Bekijk ook de shampoo voor een gevoelige hoofdhuid.',
    compare: 'Met of zonder korrels?',
    choices: ['hoofdhuid-scrub', 'hoofdhuid-serum', 'rozemarijn-haarolie', 'shampoo-gevoelige-hoofdhuid'],
    questions: [
      ['Wanneer kies ik een hoofdhuidserum in plaats van een scrub?', 'De scrub heeft voelbare korrels. Het exfoliërende serum is vloeibaar en heeft een inwerktijd van drie tot vijf minuten. Kies één van die twee voor dezelfde stap.'],
      ['Waar hoort de rozemarijnolie in mijn wasdag?', 'De haarolie met rozemarijn en amandelolie breng je vóór het wassen aan. Je kunt de olie ook over je lengtes verdelen. Voor het wassen zelf kies je een shampoo.'],
    ],
    links: [['/routine/hoofdhuid', 'Volgorde op je wasdag'], ['/shop/haar/shampoo', 'Shampoo kiezen'], ['/shop/haar/conditioners', 'Verzorging voor je punten']],
  },
  {
    group: 'haar', slug: 'styling', label: 'Haarstyling',
    title: 'Haarstyling met gel, haarspray, krullenmist of droogshampoo',
    heading: 'Haarstyling',
    intro: 'Wil je één lok in model brengen of je kapsel afwerken? Vergelijk gel en haarspray met een lichte krullenmist en droogshampoo voor tussen wasdagen.',
    compare: 'Gel of spray?',
    choices: ['flexibele-haargel', 'haarspray', 'krullenmist', 'droogshampoo'],
    questions: [
      ['Wat gebruik ik op handdoekdroog haar?', 'Haargel kun je met je vingers over handdoekdroge plukken verdelen. De krullenmist kun je op vochtig en droog haar verstuiven. Haarspray is bedoeld voor de afwerking op droog haar.'],
      ['Welke spray gebruik ik tussen twee wasbeurten?', 'Droogshampoo breng je aan bij de droge haaraanzet. Wil je vooral je krullen opnieuw in model brengen? Verdeel dan de krullenmist over de krullen die aandacht nodig hebben.'],
    ],
    links: [['/routine/styling', 'Je stylingstap kiezen'], ['/routine/krullen', 'Je krullenroutine'], ['/shop/haar/shampoo', 'Shampoo voor de volgende wasdag']],
  },
  {
    group: 'lichaam', slug: 'bodycreme-en-olie', label: 'Bodycrème en olie',
    title: 'Bodycrème, lichaamsolie en bodyserum vergelijken',
    heading: 'Bodycrème, serum en olie',
    intro: 'Van een vloeibaar bodyserum tot een olie die glans achterlaat. Vergelijk de textuur en inhoud van je verzorging voor na het douchen.',
    compare: 'Een crème of een olie na het douchen?',
    choices: ['bodycreme-gevoelige-huid', 'omega-lichaamsolie', 'lichaamsserum', 'bodycreme-ureum-panthenol'],
    questions: [
      ['Welke lichaamsverzorging geeft een glanzende finish?', 'De Omega 6–9 lichaamsolie laat glans achter op je armen en benen. Kies je liever een crème die vlot intrekt? Bekijk dan de bodycrème voor de gevoelige huid.'],
      ['Kan ik dezelfde geur kiezen voor handen en lichaam?', 'Het Silk Skin lichaamsserum en de handcrème zijn er in dezelfde twee geurrichtingen. Kies bij allebei amber en leer of kruiden en sandelhout.'],
    ],
    links: [['/products/handcreme', 'Handcrème in dezelfde geur'], ['/routine/lichaam', 'Texturen vergelijken'], ['/products/hand-en-bodywash', 'Hand- en douchegel']],
  },
  {
    group: 'lichaam', slug: 'babyverzorging', label: 'Babyverzorging',
    title: 'Babyverzorging voor in en na het bad',
    heading: 'Babyverzorging',
    intro: 'Vergelijk babywasgel met kant-en-klaar schuim uit een pompje. Bekijk de shampoo voor het haar en de bodylotion voor na het bad.',
    compare: 'Wasgel of wasschuim?',
    choices: ['baby-wasgel', 'baby-wasschuim', 'babyshampoo', 'baby-bodylotion'],
    questions: [
      ['Hoe verschilt babywasgel van wasschuim?', 'De wasgel is vloeibaar en bevat rozenwater en kamille. Uit het pompje van het wasschuim komt direct schuim. Op de fles vind je onder meer kamille en aloë vera.'],
      ['Wat zit er in welke fles?', 'De shampoo voor het haar zit in een fles van 400 ml, de wasgel in 390 ml en het schuim in 150 ml. De lotion van 190 ml is voor na het bad. Lees voor gebruik het etiket van de gekozen fles.'],
    ],
    links: [['/routine/baby', 'De stappen rond het badje'], ['/products/babyshampoo', 'Bekijk de babyshampoo'], ['/products/baby-bodylotion', 'Bekijk de bodylotion']],
  },
]

export const shelves = editorial.flatMap((s) => {
  const parent = departments.find(g => g.slug === s.group)
  const pairs = formats.filter(f => f.shelf === s.slug && s.choices.includes(f.regular))
  const items = productLinks([...s.choices, ...pairs.map(f => f.mini)]).filter(hasOffer)
  const sizes = pairs.filter(f => [f.mini, f.regular].every(slug => items.some(item => item.slug === slug)))
  return parent && collectionPreview && items.length >= 2
    ? [{ ...s, parent, items, sizes, path: '/shop/' + s.group + '/' + s.slug }]
    : []
})
export type Selection = (typeof shelves)[number]
export function categoryImage(p: Product) {
  const first = p.options.find(o => !o.incomplete && hasOffer({ options: [o] }))
  const photo = designFile(p, first?.id)
  return campaignViews(photo, p.name)[0]?.src ?? photo
}
export const selectionsFor = (p: Product) => shelves.filter(s => s.items.includes(p))
export const selectionFor = (p: Product) =>
  selectionsFor(p).find(s => s.group === p.group &&
    (s.slug === 'hoofdhuid') === (p.section === 'Hoofdhuid') &&
    (p.slug !== 'olieserum-retinol-alternatief' || s.slug === 'gezichtsolie'))
    ?? selectionsFor(p).find(s => s.group === p.group)

export function formatComparison(product: Product) {
  for (const shelf of selectionsFor(product)) {
    const pair = shelf.sizes.find(f => f.regular === product.slug || f.mini === product.slug)
    if (pair) return shelf.path + '#vergelijk-' + pair.mini
  }
}
