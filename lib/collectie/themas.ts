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

const additions: Shelf[] = [
  {
    group: 'gezicht', slug: 'zonder-parfum', label: 'Zonder parfum',
    title: 'Gezichtscrème zonder parfum voor dag en nacht',
    heading: 'Gezichtscrèmes zonder parfum',
    intro: 'Van een lichte dagcrème met aloë vera tot een rijke crème met sheaboter. Vergelijk drie parfumvrije crèmes van 50 ml op textuur, ingrediënten en prijs.',
    compare: 'Lichte dagcrème of rijke crème?',
    choices: ['gezichtscreme-zonder-parfum', 'rijke-creme-zonder-parfum', 'nachtcreme-zonder-parfum'],
    questions: [
      ['Welke crème voelt rijker aan op een droge huid?', 'De rijke crème combineert sheaboter en cacaoboter met arganolie en olijfolie. Liever een lichtere laag onder je zonnebrand? Bekijk de dagcrème met aloë vera en jojobaolie.'],
      ['Wat zit er in de nachtcrème?', 'De nachtcrème bevat onder meer mangoboter, jojobaolie en rode algen. Je kunt haar als laatste stap over je serum verdelen, ook op je hals en decolleté.'],
      ['Ruikt een parfumvrije crème nergens naar?', 'De grondstoffen kunnen van zichzelf een geur hebben. Vermijd je een bepaalde stof? Vergelijk de volledige ingrediëntenlijst op de verpakking met de naam van die stof.'],
    ],
    links: [['/journal/droge-huid-routine-verzorging', 'Een korte routine voor een droge huid'], ['/journal/parfumvrij-of-geurloos', 'Geurloos of zonder parfum?'], ['/shop/gezicht/niacinamide', 'Een serum zonder parfum erbij kiezen']],
  },
  {
    group: 'gezicht', slug: 'niacinamide', label: 'Niacinamide',
    title: 'Niacinamide kopen als serum, gelcrème of oogpatches',
    heading: 'Verzorging met niacinamide',
    intro: 'Wil je je eigen dagcrème houden? Kies een los niacinamideserum. Vergelijk het met een lichte gelcrème en met patches voor onder de ogen.',
    compare: 'Niacinamide als serum of crème?',
    choices: ['niacinamide-exosomen-serum', 'gelcreme-niacinamide', 'hydrogel-oogpatches'],
    questions: [
      ['Hoe gebruik ik niacinamide met mijn eigen dagcrème?', 'Verdeel het serum na het reinigen en vóór je vertrouwde crème. Wil je één laag minder? De gelcrème bevat zelf niacinamide en neemt de plaats van een crème in.'],
      ['Welke van deze producten zijn parfumvrij?', 'Het niacinamideserum en de hydrogel-oogpatches zijn parfumvrij. De gelcrème heeft een bloemige geur. Controleer bij een specifieke gevoeligheid altijd het volledige etiket.'],
      ['Wat als mijn crème al niacinamide bevat?', 'Zoek naar Niacinamide in de ingrediëntenlijst. Komt die naam al voor en bevalt je crème, dan hoef je voor dit ingrediënt geen apart serum toe te voegen.'],
    ],
    links: [['/journal/niacinamide-serum-gids', 'Wat zegt het percentage op een serum?'], ['/journal/retinol-niacinamide-samen-gebruiken#vraag-niacinamide-moment', 'Niacinamide en retinol verdelen over de dag'], ['/shop/gezicht/zonder-parfum', 'Gezichtscrèmes zonder parfum']],
  },
  {
    group: 'gezicht', slug: 'retinol-alternatieven', label: 'Alternatieven voor retinol',
    title: 'Alternatieven voor retinol met bakuchiol of Bidens pilosa',
    heading: 'Alternatieven voor retinol',
    intro: 'Zoek je bakuchiol? Dat vind je hier in het olieserum. Het gewone serum, de crème en het oogserum bevatten extract van Bidens pilosa.',
    compare: 'Bakuchiol in olie of Bidens pilosa in serum?',
    choices: ['olieserum-retinol-alternatief', 'retinol-alternatief-serum', 'retinol-alternatief-creme', 'oogserum-retinol-alternatief'],
    questions: [
      ['Welk serum bevat bakuchiol?', 'Het olieserum bevat bakuchiol en rozenbottelolie. Verdeel het als laatste stap van je avondverzorging. Op de ingrediëntenlijst staat de naam Bakuchiol.'],
      ['Kan ik het serum overslaan als ik de crème kies?', 'Ja. Zowel het serum als de crème met Bidens pilosa bevat dit plantenextract. Kies het serum als je al een fijne crème hebt. De crème kun je ’s ochtends en ’s avonds gebruiken.'],
      ['Hoeveel procent retinol zit er in deze producten?', 'Deze vier producten bevatten geen retinol. Bakuchiol en Bidens pilosa zijn andere ingrediënten. Je kunt de hoeveelheid daarvan niet omrekenen naar een percentage retinol.'],
    ],
    links: [['/journal/bakuchiol-vs-retinol', 'Wat is onderzocht bij bakuchiol?'], ['/journal/bidens-pilosa-of-bakuchiol', 'Bidens pilosa en bakuchiol op het etiket'], ['/shop/gezicht/gezichtsolie', 'Gezichtsoliën vergelijken']],
  },
  {
    group: 'gezicht', slug: 'peptiden', label: 'Peptiden',
    title: 'Peptidenserum, dag- en nachtcrème of oogcrème kiezen',
    heading: 'Gezichtsverzorging met peptiden',
    intro: 'Vergelijk een serum met hexapeptide-11, een crème voor dag en nacht en een oogcrème. Van de eerste twee kun je ook vijf zakjes van 2 ml kiezen.',
    compare: 'Peptiden in een serum of in je crème?',
    choices: ['peptidenserum', 'peptidencreme', 'oogcreme-peptiden'],
    questions: [
      ['Wanneer kies ik het peptidenserum?', 'Kies het serum als je al een dagcrème gebruikt die goed bevalt. Het flesje van 30 ml bevat onder meer hexapeptide-11 en aardbeizaadolie. Gebruik het vóór je crème.'],
      ['Kan ik met één crème de ochtend en avond afdekken?', 'De peptidencrème van 50 ml is bedoeld voor beide momenten. De oogcrème van 15 ml is voor de huid langs de oogcontour.'],
      ['Hoeveel zit er in de kleine verpakking?', 'Zowel bij het serum als bij de gezichtscrème koop je vijf afzonderlijke zakjes van 2 ml. Dat is samen 10 ml per verpakking. In de vergelijking zie je de prijs per 100 ml.'],
    ],
    links: [['/shop/gezicht/serums#vergelijk-mini-peptidenserum', 'Prijzen van de twee serumformaten'], ['/shop/gezicht/gezichtscremes#vergelijk-mini-peptidencreme', 'Prijzen van de twee crèmeformaten'], ['/shop/gezicht/oogverzorging', 'Andere oogcrèmes vergelijken']],
  },
  {
    group: 'haar', slug: 'krullen', label: 'Voor krullen',
    title: 'Krullenproducten voor je wasdag en de dagen ertussen',
    heading: 'Verzorging voor krullen',
    intro: 'Was je haar met krullenshampoo, kies hoe je de 3-in-1 gebruikt of fris droge krullen op met een mist. Je kunt elke stap los kiezen.',
    compare: 'Uitspoelen of laten zitten?',
    choices: ['krullenverzorging-3-in-1', 'krullenmist', 'krullenshampoo'],
    questions: [
      ['Kan de 3-in-1 als conditioner én als leave-in?', 'Ja. Gebruik na je shampoo een beetje door de lengtes en spoel uit als conditioner. Kies je voor styling, verdeel dan een kleine hoeveelheid door schoon, vochtig haar en laat die zitten.'],
      ['Wat gebruik ik als mijn punten droog aanvoelen?', 'De 3-in-1 heeft ook een maskertoepassing. Verdeel wat meer over lengtes en punten, laat minstens tien minuten intrekken en spoel goed uit.'],
      ['Moet ik mijn krullen eerst wassen voor de mist?', 'Je kunt de mist ook tussen wasdagen op droge of vochtige krullen aanbrengen. Begin met een kleine hoeveelheid op de plekken die je opnieuw in model wilt brengen.'],
    ],
    links: [['/routine/krullen', 'Je wasdag stap voor stap'], ['/shop/haar/styling', 'Mist, gel en spray vergelijken'], ['/journal/leave-in-of-conditioner#vraag-krullen-masker', 'Een masker voor krullen gebruiken']],
  },
  {
    group: 'haar', slug: 'keratine', label: 'Met keratine',
    title: 'Keratineshampoo, conditioner, haarmasker en leave-in',
    heading: 'Haarproducten met keratine',
    intro: 'Een conditioner voor onder de douche of een mist die in je haar blijft? Vergelijk de vier stappen met keratine en de kleinere verpakkingen voor op reis.',
    compare: 'Conditioner of leave-in mist?',
    choices: ['keratine-conditioner', 'keratine-leave-in', 'keratine-shampoo', 'keratine-haarmasker'],
    questions: [
      ['Welke stap spoel ik uit?', 'Spoel de shampoo uit. De conditioner verdeel je door lengtes en punten en spoel je na één tot twee minuten uit. Ook het haarmasker spoel je uit. De leave-in mist blijft in vochtig haar.'],
      ['Heb ik naast de conditioner een masker nodig?', 'Je kunt per wasbeurt kiezen. De conditioner kost weinig tijd. Wil je extra aandacht besteden aan droge punten, gebruik dan op die wasdag het masker volgens de aanwijzingen op de verpakking.'],
      ['Wat neem ik mee op reis?', 'Van de shampoo, conditioner en het masker zijn er verpakkingen met vijf zakjes van 5 ml. Dat is 25 ml in totaal per product. Bekijk in de vergelijking de prijs per 100 ml.'],
    ],
    links: [['/routine/keratine', 'De volgorde op een wasdag'], ['/shop/haar/shampoo#vergelijk-mini-keratine-shampoo', 'Keratineshampoo in twee formaten'], ['/journal/leave-in-of-conditioner', 'Wat spoel je uit?']],
  },
  {
    group: 'make-up', slug: 'teint', label: 'Foundation, concealer en CC',
    title: 'Foundation, concealer of CC-stick voor je teint',
    heading: 'Foundation, concealer of CC-stick?',
    intro: 'Kies een vloeibare basis, dek plaatselijk met concealer of werk je teint onderweg bij met een stick. Vergelijk de tinten per product.',
    compare: 'Vloeibare foundation of een stick?',
    choices: ['foundation-peptiden', 'cc-stick-ceramiden', 'concealer'],
    questions: [
      ['Heb ik foundation nodig onder concealer?', 'Je kunt concealer ook los gebruiken. Stip een beetje aan waar je dekking wilt en vervaag de rand. Voor een basis over je hele gezicht kun je met een dunne laag foundation beginnen.'],
      ['Is hetzelfde kleurnummer bij elk product gelijk?', 'Kijk naar de hele kleurnaam. Nummer 05 is bij de foundation Fair Neutral en bij de concealer Light Cool. Vergelijk de ondertoon bij daglicht met de overgang van je kaak naar je hals.'],
      ['Welke basis kan ik zonder kwast aanbrengen?', 'De CC-stick kun je met je vingers verdelen. Begin met weinig en bouw de dekking plaatselijk op. De stick bevat onder meer ceramiden en cacaoboter.'],
    ],
    links: [['/routine/tint-kiezen', 'Vergelijk tinten op ondertoon'], ['/hyaluronzuur-serum/onder-make-up#vraag-serum-rolletjes', 'Waarom gaat mijn serum rollen onder make-up?'], ['/products/tweefasen-makeup-remover', 'Make-up aan het einde van de dag verwijderen'], ['/shop/gezicht/reiniging', 'Gezichtsreiniging vergelijken']],
  },
  {
    group: 'lichaam', slug: 'bad-en-douche', label: 'Bad en douche',
    title: 'Badzout, bruisballen en douchegel op geur kiezen',
    heading: 'Voor in bad en onder de douche',
    intro: 'Zin in eucalyptus en munt of liever lavendel? Kies een bruisbal voor één bad, doseer zelf met badzout of vergelijk de douchegels.',
    compare: 'Badzout of een bruisbal?',
    choices: ['badzout', 'bruisbal', 'hand-en-bodywash', 'haar-en-bodywash', 'gezicht-lichaam-reiniger'],
    questions: [
      ['Wat kan ik voor meerdere baden gebruiken?', 'De pot met 500 g badzout kun je per bad doseren. Eén bruisbal van 125 g is bedoeld voor één bad. Bij de bruisbal kun je bijvoorbeeld kiezen voor neroli en sinaasappel of bergamot en den.'],
      ['Welke douchegel kan mee naar de sportschool?', 'De haar- en douchegel met vetiver en amber kun je ook als shampoo gebruiken. Wil je liever je gezicht en lichaam met één product wassen? Kies dan de gezichts- en lichaamsreiniger van 390 ml.'],
      ['Welke geur past bij een cadeau?', 'Voor iemand die van een warme, houtachtige geur houdt, is er badzout met sandelhout en patchoeli. Voor een frisse geur kun je een bruisbal met eucalyptus en munt kiezen.'],
    ],
    links: [['/routine/bad', 'Een bad voorbereiden'], ['/routine/geur', 'Kies op geurfamilie'], ['/shop/lichaam/bodycreme-en-olie', 'Lichaamsverzorging voor na het douchen']],
  },
]
export const collectionDecember = additions.map(s => '/shop/' + s.group + '/' + s.slug)

const editorial: Shelf[] = [
  {
    group: 'gezicht', slug: 'serums', label: 'Serums',
    title: 'Gezichtsserums met hyaluronzuur, vitamine C of peptiden',
    heading: 'Gezichtsserums',
    intro: 'Gel of vloeibaar serum? Vergelijk hyaluronzuur, vitamine C, niacinamide en peptiden op textuur, ingrediënten en prijs per 100 ml.',
    compare: 'Twee serums voor onder je crème',
    choices: ['vitamine-c-serum', 'niacinamide-exosomen-serum', 'peptidenserum', 'hydraterend-serum', 'hyaluron-gel', 'retinol-alternatief-serum', 'glow-serum', 'jelly-serum', 'teintserum', 'centella-pdrn-serum', 'cafeine-gel', 'ginkgo-gel', 'olieserum-retinol-alternatief'],
    questions: [
      ['Welk serum met hyaluronzuur past onder mijn dagcrème?', 'Houd je van een gel, bekijk dan de Hyalurongel. Het Hydraterend serum is vloeibaarder en bevat ook betaïne. Breng een dunne laag aan en laat die even intrekken voordat je je crème verdeelt.'],
      ['Wat is het verschil tussen de retinolalternatieven?', 'Het serum met Bidens pilosa bevat ook jojobaolie en hyaluronzuur. Het olieserum bevat bakuchiol en rozenbottelolie en is bedoeld als laatste stap in de avond. Bekijk de ingrediënten van de flacon die je kiest.'],
      ['Wanneer kies ik een mini?', 'Wil je eerst weten hoe het serum aanvoelt onder je eigen crème of make-up? Van het vitamine C-serum en peptidenserum is er ook een kleine verpakking. Vergelijk voor dagelijks gebruik de prijs per 100 ml.'],
    ],
    links: [['/journal/hyaluronzuur-serum-gids', 'Hyaluronzuur op je etiket'], ['/hyaluronzuur-serum', 'Vergelijk producten met hyaluronzuur'], ['/shop/minis', 'Serums in reisformaat'], ['/shop/gezicht/gezichtscremes', 'Gezichtscrèmes']],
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

export const shelves = [...editorial, ...additions].flatMap((s) => {
  const parent = departments.find(g => g.slug === s.group)
  const pairs = formats.filter(f => (f.shelf === s.slug || ['peptiden', 'keratine'].includes(s.slug)) && s.choices.includes(f.regular))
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
