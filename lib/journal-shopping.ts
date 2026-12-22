import type { JournalPost } from './journal'
import { campaignViews } from './collectie/campaign'

const labelGuide = 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'
const hairGuide = 'https://www.aad.org/public/everyday-care/hair-scalp-care/hair/leave-in-conditioner-tips'

// Use the same on-label campaign as the product page, including its current image revision.
function photo(slug: string, label: string) {
  const view = campaignViews('/ontwerpen/' + slug + '.webp', label)[1]
  return view ? { image: view.src, imageAlt: view.alt } : {
    image: '/editorial-ingredienten.jpg', imageAlt: 'Een pot crème en een flesje olie tussen bladeren en bessen',
  }
}

export const shoppingGuides: JournalPost[] = [
  {
    slug: 'bidens-pilosa-of-bakuchiol',
    title: 'Bidens pilosa of bakuchiol? Zo kies je een serum zonder retinol',
    date: '22 december 2026',
    dateISO: '2026-12-22',
    category: 'Ingrediënten',
    readTime: '2 min',
    ...photo('retinol-alternatief-serum', 'Serum met retinolalternatief'),
    excerpt: 'Wil je een serum onder je eigen crème? In de MAUYI-pompflacon zit Bidens pilosa. Zoek je juist een olie voor de laatste stap van je avondroutine? In ons olieserum zit bakuchiol.',
    body: [
      { type: 'h2', content: 'Wat bedoelt een merk met een retinolalternatief?' },
      { type: 'p', content: 'Op twee flacons kan hetzelfde woord staan terwijl de ingrediënten verschillen. Bij MAUYI gaat het om twee producten zonder retinol. De naam zegt niets over een vergelijkbare sterkte of eenzelfde resultaat. Begin daarom met de achterkant van de flacon.' },
      { type: 'h2', content: 'Zo lees je beide etiketten' },
      { type: 'ul', content: [
        'Zoek je Bidens pilosa? Kijk naar de naam van dit plantenextract in de ingrediëntenlijst. In het gezichtsserum van 30 ml vind je ook jojobaolie en hyaluronzuur.',
        'Zoek je bakuchiol? Controleer of Bakuchiol letterlijk op de lijst staat. Bij MAUYI hoort die naam bij het olieserum met rozenbottelolie.',
        'Heb je liever geen geparfumeerde verzorging? Het gezichtsserum heeft een geur van roos en geranium. Controleer de volledige ingrediëntenlijst voordat je kiest.',
      ] },
      { type: 'comparison', content: {
        text: 'Heb je al een crème die goed bevalt? Het serum met Bidens pilosa past in de stap daarvoor. Je kunt je eigen crème blijven gebruiken.',
        href: '/products/retinol-alternatief-serum', label: 'Bekijk het serum van 30 ml',
      } },
      { type: 'h2', content: 'Welke stap heb je nog vrij?' },
      { type: 'p', content: 'Stel, je reinigt je gezicht en gebruikt daarna een nachtcrème. Voor het serum maak je ruimte tussen die twee stappen. Verdeel een dun laagje en wacht tot je gezicht niet meer nat aanvoelt. Daarna breng je je crème aan.' },
      { type: 'p', content: 'Sluit je de avond juist graag af met een olie? Dan kun je voor het olieserum kiezen. Je hebt voor die keuze geen tweede serum nodig.' },
      { type: 'faq', content: [
        { id: 'vraag-verschil', q: 'Is Bidens pilosa hetzelfde als bakuchiol?', a: 'Nee. Bidens pilosa is de naam van een plant waarvan een extract in ons serum zit. Bakuchiol is een ander ingrediënt. Bij ons vind je het in het olieserum.', link: ['Bekijk het olieserum met bakuchiol', '/products/olieserum-retinol-alternatief'] },
        { id: 'vraag-percentage', q: 'Met welk percentage retinol komt dit serum overeen?', a: 'Er is geen omrekening. Het serum bevat geen retinol. Wil je specifiek een product met retinol, dan is deze flacon niet de juiste keuze.', link: ['Hoe lees je een retinolpercentage?', '/journal/retinol-beginners-gids#vraag-retinol-concentratie'] },
        { id: 'vraag-creme', q: 'Heb ik naast het serum ook een crème met Bidens pilosa nodig?', a: 'Nee. Als je al een crème gebruikt, kun je het serum daaronder aanbrengen. Wil je juist één stap, vergelijk dan de crème en het serum.', link: ['Vergelijk de vier formules zonder retinol', '/shop/gezicht/retinol-alternatieven#vergelijken'] },
      ] },
    ],
    seo: { title: 'Bidens pilosa of bakuchiol? Serum zonder retinol', description: 'Wat is het verschil tussen Bidens pilosa en bakuchiol? Vergelijk de ingrediënten, de textuur en de volgorde van serum, crème en olie.' },
  },
  {
    slug: 'parfumvrij-of-geurloos',
    title: 'Waarom ruikt mijn parfumvrije crème toch?',
    date: '20 december 2026',
    dateISO: '2026-12-20',
    category: 'Ingrediënten',
    readTime: '2 min',
    ...photo('rijke-creme-zonder-parfum', 'Rijke crème zonder parfum'),
    excerpt: 'Parfumvrij zegt iets over de formule. Geurloos beschrijft wat je ruikt. Een crème met plantaardige oliën of boters kan ook zonder toegevoegd parfum een eigen geur hebben.',
    sources: [
      { label: 'American Academy of Dermatology over parfumvrije verzorging bij een droge huid', url: labelGuide },
      { label: 'FDA over de betekenis van unscented op een cosmetica-etiket', url: 'https://www.fda.gov/cosmetics/cosmetic-ingredients/fragrances-cosmetics' },
    ],
    body: [
      { type: 'h2', content: 'Wat staat er op de voorkant?' },
      { type: 'p', content: 'Je staat voor het schap met twee crèmes. Op de ene staat “fragrance-free”, op de andere “unscented”. Als je toegevoegd parfum wilt vermijden, begin dan bij de eerste. Een product dat nergens naar ruikt, kan ingrediënten bevatten die een andere geur maskeren.' },
      { type: 'h2', content: 'Draai de verpakking om' },
      { type: 'ul', content: [
        'Zoek de volledige lijst achter Ingredients. Op de voorkant staan vaak maar twee of drie ingrediënten.',
        'Let op Parfum of Fragrance. Zie je een geurstof die je zelf wilt vermijden, controleer die dan ook apart.',
        'Vergelijk dezelfde variant. Een andere geur of uitvoering kan een andere ingrediëntenlijst hebben.',
      ] },
      { type: 'comparison', content: {
        text: 'Heb je de ingrediëntenlijst op je telefoon? De etiketcheck markeert een aantal veelgebruikte namen. Een ontbrekende markering geeft geen zekerheid over allergieën.',
        href: '/ingredients#etiketcheck', label: 'Lees de namen op mijn etiket',
      } },
      { type: 'h2', content: 'Twee crèmes zonder parfum, twee texturen' },
      { type: 'p', content: 'Bij de lichtere dagcrème van MAUYI lees je onder meer aloë vera en jojobaolie. De rijke crème bevat sheaboter en cacaoboter. Houd je van een dunne laag onder je zonnebrand, bekijk dan de eerste. Voor een vol gevoel op je wangen kun je de tweede vergelijken.' },
      { type: 'p', content: 'Een vertrouwde crème die prettig aanvoelt kun je gewoon blijven gebruiken. Reageert je huid vaker op verzorging of heb je een vastgestelde contactallergie? Vraag je arts op welke namen je specifiek moet letten.' },
      { type: 'faq', content: [
        {
          id: 'vraag-parfumvrij-geurloos',
          q: 'Is geurloos hetzelfde als parfumvrij?',
          a: 'Een geurloos product kan stoffen bevatten die de geur van andere ingrediënten maskeren. Wil je toegevoegd parfum vermijden, let dan op parfumvrij of fragrance-free en controleer de ingrediëntenlijst.',
          link: ['Zoek parfum op de ingrediëntenlijst', '/ingredients#geur'],
          source: ['Uitleg van de American Academy of Dermatology', labelGuide],
        },
        {
          id: 'vraag-creme-zonder-parfum',
          q: 'Welke gezichtscrème zonder parfum past onder mijn make-up?',
          a: 'Zoek je een lichte basis? Bekijk dan de dagcrème zonder parfum. Verdeel eerst de crème, gebruik daarna je zonnebrand en breng als laatste je make-up aan.',
          link: ['Vergelijk drie parfumvrije crèmes', '/shop/gezicht/zonder-parfum#vergelijken'],
          source: ['De volgorde van huidverzorging volgens de American Academy of Dermatology', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
        },
        {
          id: 'vraag-parfumvrije-nachtcreme',
          q: 'Wat is het verschil tussen de rijke crème en de nachtcrème zonder parfum?',
          a: 'De rijke crème bevat sheaboter en cacaoboter. In de parfumvrije nachtcrème vind je mangoboter en jojobaolie. Beide verpakkingen bevatten 50 ml.',
          link: ['Bekijk de nachtcrème en de ingrediënten', '/products/nachtcreme-zonder-parfum#ingredienten'],
        },
      ] },
    ],
    seo: {
      title: 'Parfumvrij of geurloos? Zo lees je het etiket van je crème',
      description: 'Waarom een crème zonder parfum toch kan ruiken. Herken fragrance-free en unscented en vergelijk drie parfumvrije gezichtscrèmes op textuur.',
    },
  },
  {
    slug: 'leave-in-of-conditioner',
    title: 'Conditioner uitspoelen of laten zitten?',
    date: '20 december 2026',
    dateISO: '2026-12-20',
    category: 'Haar',
    readTime: '2 min',
    ...photo('keratine-leave-in', 'Keratine leave-in mist'),
    excerpt: 'Een gewone conditioner spoel je na het wassen uit. Een leave-in blijft in je haar. Kijk naar de gebruiksaanwijzing op de fles, ook als je conditioner zo licht aanvoelt dat je hem het liefst zou laten zitten.',
    sources: [
      { label: 'American Academy of Dermatology over het gebruik van leave-in conditioner', url: hairGuide },
      { label: 'American Academy of Dermatology over het verzorgen van krullen', url: 'https://www.aad.org/public/everyday-care/hair-scalp-care/hair/curly-hair-care' },
    ],
    body: [
      { type: 'h2', content: 'Waar loopt je kam vast?' },
      { type: 'p', content: 'Zit er al een knoop in je haar als je de shampoo hebt uitgespoeld? Verdeel dan onder de douche conditioner over je lengtes en punten. Maak de knoop voorzichtig los met je vingers. Begin onderaan en werk steeds iets verder omhoog. Spoel de conditioner uit volgens het etiket.' },
      { type: 'p', content: 'Gaat dat prima, maar krijg je na het drogen toch last van stugge punten? Probeer daar eens een beetje leave-in op handdoekdroog haar. Houd bij de eerste wasbeurt de rest van je routine gelijk. Zo merk je wat die ene stap verandert.' },
      { type: 'h2', content: 'Zo gebruik je een leave-in mist' },
      { type: 'ul', content: [
        'Knijp na het uitspoelen het overtollige water uit je haar. Dep het met een handdoek.',
        'Verdeel een kleine hoeveelheid over de punten en lengtes waar je haar stroef aanvoelt. Laat de aanzet vrij.',
        'Laat de mist in je haar zitten en breng het in model. Voelen je punten na het drogen zwaar? Gebruik de volgende keer minder.',
      ] },
      { type: 'comparison', content: {
        text: 'Bij de producten met keratine lijken de namen op elkaar. De conditioner gebruik je onder de douche. De leave-in mist verstuif je erna.',
        href: '/shop/haar/conditioners#vergelijken', label: 'Vergelijk conditioner en mist',
      } },
      { type: 'h2', content: 'Eén pot voor drie toepassingen' },
      { type: 'p', content: 'Op sommige verpakkingen staan meerdere gebruiksaanwijzingen. Bij de 3-in-1 krullenverzorging kun je per wasdag kiezen. Wil je snel klaar zijn? Gebruik de crème als uitspoelbare conditioner. Met meer tijd kun je er een masker van maken. Voor een leave-in verdeel je alleen een klein beetje over vochtig haar.' },
      { type: 'faq', content: [
        {
          id: 'vraag-leave-in',
          q: 'Kan ik leave-in conditioner na een gewone conditioner gebruiken?',
          a: 'Ja. Spoel je gewone conditioner eerst uit. Verdeel daarna een kleine hoeveelheid leave-in over vochtige lengtes en punten. Als je haar al soepel valt, kun je die laatste stap overslaan.',
          link: ['Bekijk de keratine leave-in mist', '/products/keratine-leave-in'],
          source: ['Advies over leave-in van de American Academy of Dermatology', hairGuide],
        },
        {
          id: 'vraag-conditioner-uitspoelen',
          q: 'Kan ik gewone conditioner verdunnen en in mijn haar laten zitten?',
          a: 'Spoel een conditioner die je volgens het etiket moet uitspoelen altijd uit, ook als je hem met water hebt verdund. Kies voor gebruik na het douchen een product waarop uitdrukkelijk leave-in staat.',
          link: ['Bekijk de stappen van een wasdag', '/routine/haar-wassen'],
          source: ['Waarom het verschil in formule telt', hairGuide],
        },
        {
          id: 'vraag-krullen-masker',
          q: 'Hoe lang laat ik de 3-in-1 krullenverzorging als masker zitten?',
          a: 'Verdeel het masker over je gewassen lengtes en punten. Laat het minstens tien minuten intrekken en spoel het daarna uit. Alleen bij de leave-in toepassing laat je een kleine hoeveelheid in je haar zitten.',
          link: ['Bekijk de drie manieren om de krullencrème te gebruiken', '/products/krullenverzorging-3-in-1'],
        },
      ] },
    ],
    seo: {
      title: 'Leave-in of gewone conditioner? Dit spoel je uit',
      description: 'Zo gebruik je conditioner en leave-in na het wassen. Lees waar je de mist aanbrengt en wanneer je een krullenmasker uitspoelt.',
    },
  },
]
