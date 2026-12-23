import { shoppingGuides } from './journal-shopping'

export type JournalPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  readTime: string
  date: string
  dateISO: string
  updatedISO?: string
  sources?: { label: string; url: string }[]
  image: string
  imageAlt: string
  body: Section[]
  seo: { title: string; description: string }
  featured?: boolean
}

export type FaqItem = {
  q: string
  a: string
  id?: string
  link?: [label: string, href: string]
  source?: [label: string, href: string]
}
export type ComparisonLink = { text: string; href: string; label: string }

export type Section = {
  anchor?: string
  type: 'h2' | 'h3' | 'p' | 'ol' | 'ul' | 'callout' | 'cta' | 'faq' | 'comparison'
  content: string | string[] | FaqItem[] | ComparisonLink
}

const POSTS: JournalPost[] = [
  {
    slug: 'bakuchiol-vs-retinol',
    title: 'Bakuchiol of retinol tegen rimpels?',
    date: 'Juni 2026',
    dateISO: '2026-06-01',
    category: 'Ingrediënten',
    image: '/journal-serum.jpg',
    imageAlt: 'Bruin pipetflesje op een vierkant blok natuursteen naast een gedroogde grasspriet',
    excerpt:
      'Retinol is een vorm van vitamine A. Bakuchiol is een plantaardig ingrediënt. In een kleine studie meldden gebruikers van de retinolcrème vaker schilfers en een prikkend gevoel. Wat zegt dat over je eigen serum?',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://pubmed.ncbi.nlm.nih.gov/29947134/',
        label: 'Dhaliwal en collega’s over bakuchiol en retinol, British Journal of Dermatology',
      },
      {
        url: 'https://pubmed.ncbi.nlm.nih.gov/38564402/',
        label: 'Systematisch overzicht van vijftien klinische onderzoeken naar bakuchiol',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
        label: 'American Academy of Dermatology over het gebruik van retinoïden',
      },
      {
        url: 'https://health.clevelandclinic.org/bakuchiol',
        label: 'Cleveland Clinic over bakuchiol',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Twee verschillende ingrediënten',
      },
      {
        type: 'p',
        content:
          'Retinol is een vorm van vitamine A. Bakuchiol is een stof van plantaardige oorsprong. Je ziet ze allebei op verpakkingen van producten voor fijne lijntjes en een ongelijkmatige teint. Aan die overeenkomst kun je nog niet zien hoe een crème op jouw huid aanvoelt.',
      },
      {
        type: 'h2',
        anchor: 'onderzoek',
        content: 'Wat bleek na twaalf weken?',
      },
      {
        type: 'p',
        content:
          'Dhaliwal en collega’s vergeleken twee crèmes bij 44 deelnemers. In beide groepen namen het gemeten rimpeloppervlak en de hyperpigmentatie af. Het verschil tussen de groepen was niet statistisch significant. Daarmee is nog niet bewezen dat de twee ingrediënten even goed werken.',
      },
      {
        type: 'p',
        content: 'Een overzicht van vijftien onderzoeken naar bakuchiol laat zien waarom vergelijken lastig is. Twaalf studies hadden geen controlegroep. In tien studies werd bakuchiol gecombineerd met andere stoffen.',
      },
      {
        type: 'h2',
        content: 'Wat kun je daar thuis mee?',
      },
      {
        type: 'p',
        content:
          'Het ging om twee specifieke crèmes in een kleine groep. Het onderzoek vertelt je weinig over een andere formule met een ander percentage, of over je eigen reactie op een product. Ook de andere ingrediënten van een crème spelen mee.',
      },
      {
        type: 'p',
        content:
          'Schrijf eens op wat je wilt veranderen aan je verzorging. Zoek je vooral hydratatie? Kijk dan eerst naar de crème die je al gebruikt. Wil je iets proberen voor fijne lijntjes, lees dan de gebruiksaanwijzing en laat je adviseren als je huid snel reageert.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-bakuchiol-rimpels',
            q: 'Is bakuchiol even effectief als retinol tegen rimpels?',
            a: 'In een onderzoek van twaalf weken met 44 deelnemers nam bij beide crèmes het oppervlak van de rimpels af. De onderzoekers vonden geen duidelijk verschil. De ene groep smeerde bakuchiol twee keer per dag, de andere retinol één keer. Je kunt die uitkomst dus niet zomaar op twee serums in de winkel toepassen.',
            link: ['Wat zit er in een serum met bakuchiol?', '/journal/wat-is-bakuchiol'],
            source: ['Onderzoek van Dhaliwal en collega’s', 'https://pubmed.ncbi.nlm.nih.gov/29947134/'],
          },
          {
            id: 'vraag-alternatief',
            q: 'Hoe kies ik een bakuchiolserum als alternatief voor retinol?',
            a: 'Zoek naar Bakuchiol in de ingrediëntenlijst. Ook een serum met bijvoorbeeld Bidens pilosa kan als retinolalternatief worden verkocht. Wil je specifiek bakuchiol, controleer dan die naam en kies daarna of je een olie of een lichtere textuur wilt.',
            link: ['Bidens pilosa of bakuchiol? Zo lees je het etiket', '/journal/bidens-pilosa-of-bakuchiol'],
          },
          {
            id: 'vraag-bakuchiol-retinol-verschil',
            q: 'Is bakuchiol een vorm van retinol?',
            a: 'Nee. Het zijn verschillende stoffen. Op de ingrediëntenlijst heten ze Bakuchiol en Retinol.',
          },
          {
            id: 'vraag-bakuchiol-irritatie',
            q: 'Kan bakuchiol mijn huid irriteren?',
            a: 'Ja. Ook bij een plantaardige stof kun je een reactie krijgen. Stop met het gebruik als je huid geïrriteerd raakt.',
            link: ['Wat doe ik bij een reactie op een nieuw product?', '/journal/niacinamide-gevoelige-huid#vraag-nieuw-product-irritatie'],
            source: ['Cleveland Clinic over bakuchiol', 'https://health.clevelandclinic.org/bakuchiol'],
          },
        ],
      },
    ],
    seo: {
      title: 'Bakuchiol vs. retinol: wat is het verschil?',
      description:
        'Twee crèmes, 44 deelnemers en twaalf weken smeren. Hoe verschilden gebruik en verdraagbaarheid in het onderzoek naar bakuchiol en retinol?',
    },
  },
  {
    slug: 'waarom-minder-beter-werkt',
    title: 'Hoe maak je je huidverzorging eenvoudiger?',
    date: 'Mei 2026',
    dateISO: '2026-05-15',
    category: 'Routine',
    image: '/journal-minder-beter.jpg',
    imageAlt: 'Witte pompflacon op licht gemarmerde steen',
    excerpt:
      'Leg je reiniger, crème en zonnebrand op een rij. Kijk daarna welke extra stap je zou missen als je de rest van de week met alleen die drie producten op pad ging.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget',
        label: 'American Academy of Dermatology over een eenvoudige routine',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order',
        label: 'American Academy of Dermatology over de volgorde van huidverzorging',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Eerst de producten die opgaan',
      },
      {
        type: 'p',
        content:
          'Van welke tube knijp je altijd het allerlaatste beetje eruit? En welke flacon is na een halfjaar nog bijna vol? Vaak weet je precies waarom. De ene crème verdwijnt moeiteloos onder je make-up. De andere blijft aan je kussensloop plakken.',
      },
      {
        type: 'p',
        content:
          'Leg de producten die je graag gebruikt apart. Dat is een beter vertrekpunt voor je volgende aankoop dan een lijst met alle ingrediënten die je ooit zou kunnen proberen.',
      },
      {
        type: 'h2',
        content: 'Waar is elke stap voor?',
      },
      {
        type: 'p',
        content:
          'De American Academy of Dermatology noemt reinigen, hydrateren en beschermen tegen de zon als eenvoudige basis. Bekijk wat er op je plank staat en wat je ermee wilt bereiken.',
      },
      {
        type: 'h2',
        content: 'Herken de overlap',
      },
      {
        type: 'p',
        content:
          'Staat op twee flacons “hydraterend”? Kijk aan de achterkant naar namen als Glycerin en Sodium Hyaluronate. Als je dagelijkse crème prettig voelt en die vochtbinders al bevat, kun je een tweede product voor hetzelfde doel laten staan.',
      },
      {
        type: 'h2',
        content: 'Probeer één verandering',
      },
      {
        type: 'p',
        content:
          'Wil je wel iets nieuws, verander dan één product per keer. Op de eerste ochtend merk je misschien al hoe een gel onder je zonnebrand voelt. Dat vertelt je nog niets over de werking op lange termijn, wel of je hem morgen weer wilt pakken.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-korte-routine',
            q: 'Hoe bouw ik een simpele routine met zo min mogelijk producten?',
            a: 'Gebruik je milde reiniger om ’s avonds zonnebrand en make-up te verwijderen. Neem één crème die je op beide momenten prettig vindt en gebruik overdag zonbescherming. Voeg pas een serum toe als je weet welke stap je mist.',
            link: ['Bekijk de volgorde in de ochtend en avond', '/journal/huidverzorging-routine-ochtend-avond'],
            source: ['American Academy of Dermatology over de volgorde', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
          },
          {
            id: 'vraag-geur-ochtend',
            q: 'Hoe houd ik mijn ochtendroutine kort als ik gevoelig ben voor geur?',
            a: 'Begin bij één vertrouwde crème zonder parfum en je zonbescherming. Kijk bij een reiniger ook naar het etiket. De aanduiding geurloos kan betekenen dat andere ingrediënten de geur maskeren. Is lichaamsgeur je vraag, dan is een gezichtsserum geen oplossing.',
            link: ['Herken parfum in een ingrediëntenlijst', '/ingredients#etiketcheck'],
            source: ['American Academy of Dermatology over een droge huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
          {
            id: 'vraag-verzorging-evalueren',
            q: 'Waarom lijkt mijn huidverzorging niet te werken?',
            a: 'Kies één ding dat je wilt veranderen. Trekt je huid na het wassen, kijk dan eerst naar je reiniger en crème. Wissel één product tegelijk zodat je het verschil kunt beoordelen. Stop met een product dat blijft irriteren en vraag bij aanhoudende klachten je huisarts om advies.',
            link: ['Welke stap kun je weglaten?', '/journal/waarom-minder-beter-werkt#vraag-korte-routine'],
            source: ['Cleveland Clinic over de volgorde van verzorging', 'https://health.clevelandclinic.org/proper-skin-care-product-order'],
          },
          {
            id: 'vraag-serum-basis',
            q: 'Heb ik elke dag een serum nodig?',
            a: 'Nee. Begin met een reiniger, een crème en overdag zonbescherming. Voeg pas een serum toe als je weet welke stap je mist.',
            link: ['Zo houd je je routine kort', '/journal/skincare-routine-volgorde#vraag-volgorde-basis'],
            source: ['American Academy of Dermatology over een eenvoudige routine', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget'],
          },
          {
            id: 'vraag-verzorging-recept',
            q: 'Hoe combineer ik huidverzorging met een middel op recept?',
            a: 'Verander voorgeschreven verzorging in overleg met je arts of apotheker.',
            link: ['Wat bespreek je bij een acnebehandeling?', '/journal/skincare-routine-volgorde#vraag-volgorde-acne'],
          },
        ],
      },
    ],
    seo: {
      title: 'Een simpele skincare routine in drie stappen',
      description:
        'Welke huidverzorging gebruik je echt? Loop je flacons langs, herken dubbele ingrediënten en houd een korte routine over voor drukke ochtenden.',
    },
  },
  {
    slug: 'retinol-beginners-gids',
    title: 'Hoe begin je met retinol?',
    date: 'April 2026',
    dateISO: '2026-04-10',
    category: 'Ingrediënten',
    image: '/editorial-avond.jpg',
    imageAlt: 'Bruine pipetflacon naast een brandende kaars op donker marmer',
    excerpt:
      'Begin met een milde formule in de avond. Laat tussen de eerste keren tijd om te zien hoe je huid reageert. Je crème komt meestal na retinol. Bij een gevoelige huid kan een dun laagje vooraf prettig zijn.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
        label: 'American Academy of Dermatology over het gebruik van retinoïden',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care',
        label: 'American Academy of Dermatology over zwangerschap en huidverzorging',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products',
        label: 'American Academy of Dermatology over het uitproberen van nieuwe verzorging',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Lees de hele productnaam',
      },
      {
        type: 'p',
        content:
          'Retinoïden zijn aan vitamine A verwante stoffen. Een van die stoffen is retinol. Je vindt het in cosmetische crèmes en serums. Sommige andere retinoïden worden voorgeschreven door een arts. De instructies kunnen per product sterk verschillen.',
      },
      {
        type: 'h2',
        content: 'Kies een rustige avond',
      },
      {
        type: 'p',
        content:
          'Begin op een moment waarop je verder weinig verandert aan je verzorging. De American Academy of Dermatology adviseert retinoïden in de avond te gebruiken, rustig op te bouwen en overdag je huid te beschermen tegen de zon. Volg voor de hoeveelheid en frequentie het etiket van je eigen product.',
      },
      {
        type: 'p',
        content:
          'Voeg je tegelijk een nieuwe scrub en een ander serum toe, dan is het achteraf lastig te achterhalen waar je huid op reageerde. Houd je gewone milde reiniger en crème bij de hand.',
      },
      {
        type: 'h2',
        content: 'Let op je huid',
      },
      {
        type: 'p',
        content:
          'Droogte, roodheid en schilfers kunnen voorkomen. Irritatie is geen bewijs dat een product beter werkt. Stop bij irritatie door een cosmetisch product en vraag advies als de reactie aanhoudt of je veel last hebt.',
      },
      {
        type: 'h2',
        content: 'Wanneer eerst overleggen?',
      },
      {
        type: 'p',
        content:
          'Gebruik geen retinoïden tijdens de zwangerschap. Overleg bij een zwangerschapswens, borstvoeding, een huidaandoening of medicatie met je arts of apotheker. Volg bij een voorgeschreven product altijd de instructies die je daarbij kreeg.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-retinol-concentratie',
            q: 'Welke concentratie retinol kies ik als beginner?',
            a: 'Begin met de mildste formule. Zie je binnen één serie verschillende percentages van dezelfde vorm van retinol, kies dan de laagste sterkte. Er is geen vast startpercentage voor iedereen. Check of het getal op de verpakking over retinol zelf gaat of over een mengsel van ingrediënten.',
            link: ['Liever een serum zonder retinol? Vergelijk de ingrediënten', '/journal/bidens-pilosa-of-bakuchiol'],
            source: ['American Academy of Dermatology over retinoïden', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'],
          },
          {
            id: 'vraag-retinol-creme',
            q: 'Moet ik mijn moisturizer vóór of na mijn retinolserum aanbrengen?',
            a: 'Meestal komt je crème na het serum. Reageert je huid snel op retinol, dan kan een dun laagje crème vooraf helpen. Volg de aanwijzingen op je verpakking. Bij irritatie pauzeer je het cosmetische product. Voor een middel op recept volg je het advies van je voorschrijver.',
            link: ['Wat te doen bij jeuk of schilfers', '/journal/retinol-bijwerkingen-gevoelige-huid#vraag-retinol-jeuk'],
            source: ['Cleveland Clinic over crème en retinol', 'https://health.clevelandclinic.org/anti-aging-skin-care'],
          },
          {
            id: 'vraag-retinol-avond',
            q: 'Hoe begin ik met retinol in de avond en mag dat meteen elke dag?',
            a: 'Begin rustig, ook bij ingekapseld retinol. Kies voor de eerste keer een avond met alleen je vertrouwde reiniger, het retinolproduct en je crème. Volg het etiket voor de eerste toepassing en laat tijd tussen de avonden om te zien hoe je huid reageert. Gebruik geen retinoïden tijdens de zwangerschap.',
            link: ['Lees over niacinamide en retinol', '/journal/retinol-niacinamide-samen-gebruiken'],
            source: ['American Academy of Dermatology over retinoïden', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'],
          },
          {
            id: 'vraag-retinol-gevoelig',
            q: 'Hoe begin ik met retinol als ik een gevoelige huid heb?',
            a: 'Bij aanhoudende droogte, veel roodheid of huidallergieën kan retinol ongeschikt zijn. Bespreek dan eerst met je huisarts of dermatoloog of het bij je past. Zet geen nieuw serum op een al geïrriteerde huid.',
            link: ['Een eenvoudige routine voor een droge huid', '/journal/droge-huid-routine-verzorging'],
            source: ['American Academy of Dermatology over retinoïden', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'],
          },
          {
            id: 'vraag-retinol-hoeveel',
            q: 'Hoeveel retinol gebruik je voor je gezicht?',
            a: 'Voor veel retinolcrèmes is een hoeveelheid ter grootte van een erwt voor het hele gezicht genoeg. Bij een pompje of pipet kan de dosering verschillen. Houd de aanwijzing van jouw product aan.',
            link: ['Hoe bouw je het gebruik rustig op?', '/journal/retinol-beginners-gids#vraag-retinol-avond'],
            source: ['Cleveland Clinic over het aanbrengen van verzorging', 'https://health.clevelandclinic.org/proper-skin-care-product-order'],
          },
          {
            id: 'vraag-retinol-hydratatie',
            q: 'Kan ik overdag een hydraterend serum gebruiken als ik ’s avonds retinol gebruik?',
            a: 'Ja. Gebruik het hydraterende serum bijvoorbeeld na het reinigen in de ochtend. Houd je aan de aanwijzingen op beide verpakkingen en gebruik overdag zonbescherming.',
            link: ['Kies tussen een gel en een serum', '/journal/hyaluronzuur-serum-gids#vraag-gel-of-serum'],
          },
        ],
      },
    ],
    seo: {
      title: 'Retinol voor beginners: welke sterkte kies je?',
      description:
        'Welke concentratie retinol kies je als beginner? Lees wanneer je crème voor of na je serum aanbrengt en wanneer je beter eerst advies vraagt.',
    },
  },
  {
    slug: 'huidbarriere-herstellen',
    title: 'Huidbarrière herstellen: wat kun je zelf doen?',
    date: 'Mei 2026',
    dateISO: '2026-05-20',
    category: 'Huidverzorging',
    image: '/journal-barriere.jpg',
    imageAlt: 'Detail van een wang in zacht zijlicht',
    excerpt:
      'Trekt je gezicht na het wassen? Was kort met lauw water, dep je huid voorzichtig droog en smeer meteen een crème zonder parfum die je goed verdraagt. Laat de scrub voorlopig staan.',
    updatedISO: '2026-12-22',
    readTime: '3 min',
    sources: [
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin',
        label: 'American Academy of Dermatology over wassen en de keuze tussen lotion, crème en zalf',
      },
      {
        url: 'https://health.clevelandclinic.org/skin-barrier',
        label: 'Cleveland Clinic over de functie van de huidbarrière en overmatig scrubben',
      },
      {
        url: 'https://www.thuisarts.nl/droge-huid/ik-heb-droge-huid',
        label: 'Thuisarts over de verzorging van een droge huid',
      },
      {
        url: 'https://my.clevelandclinic.org/health/treatments/23305-emollients',
        label: 'Cleveland Clinic over verzachtende huidverzorging',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Hoe herken je een verstoorde huidbarrière?',
      },
      {
        type: 'p',
        content:
          'De buitenste laag van je huid bestaat uit huidcellen en stoffen die de ruimtes ertussen vullen, waaronder vetten. Samen helpen ze vochtverlies te beperken. Die functie noemen we de huidbarrière.',
      },
      {
        type: 'p',
        content:
          'Als je huid droog wordt, kan ze ruw, trekkerig of schilferig aanvoelen. Je kunt aan dat gevoel alleen niet zien wat de oorzaak is.',
      },
      {
        type: 'h2',
        anchor: 'wassen',
        content: 'Wat kun je vandaag veranderen aan je routine?',
      },
      {
        type: 'ol',
        content: [
          'Was kort en lauw. Kies een milde, parfumvrije reiniger en gebruik alleen wat je nodig hebt om vuil en make-up te verwijderen.',
          'Dep met een zachte handdoek. Breng je crème aan terwijl de huid nog een beetje vochtig is. Smeer opnieuw als je huid later op de dag droog aanvoelt.',
          'Geef je huid rust. Laat scrubs en sterk reinigende producten staan als je huid al gevoelig aanvoelt.',
        ],
      },
      {
        type: 'h2',
        anchor: 'creme-of-zalf',
        content: 'Welke crème kies je bij een droge huid?',
      },
      {
        type: 'p',
        content: 'Een lichte lotion trekt snel in. Bij een erg droge huid kan een vettere crème prettiger zijn. Een zalf is nog vetter en laat vaak een glanzend laagje achter. Vraag bij de apotheek naar een basiszalf als je twijfelt over de textuur.',
      },
      {
        type: 'h3',
        content: 'Wat vertelt het etiket?',
      },
      {
        type: 'p',
        content:
          'Een crème kan zowel vochtbinders als vetten bevatten. Glycerine is een veelgebruikte vochtbinder. Een vette zalf helpt de verdamping van water te beperken. Je hoeft daarvoor geen ingewikkelde routine aan te leggen.',
      },
      {
        type: 'p',
        content:
          'Zoek je een crème zonder parfum? Lees ook de ingrediënten achterop. De MAUYI-nachtcrème met ceramiden bevat bijvoorbeeld Parfum/Fragrance. De nachtcrème zonder parfum is een andere formule, met onder meer jojobaolie en mangoboter.',
      },
      {
        type: 'h2',
        content: 'Wanneer vraag je hulp?',
      },
      {
        type: 'p',
        content:
          'Maak een afspraak met je huisarts als de klachten ondanks deze verzorging niet afnemen of als ze erger worden. Aan een foto of een droog gevoel alleen kun je de oorzaak niet vaststellen.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-barriere-herstel',
            q: 'Wat kan ik gebruiken als mijn huidbarrière beschadigd aanvoelt?',
            a: 'Houd het bij een zachte reiniging en een parfumvrije crème die je al verdraagt. Laat scrubs en nieuwe actieve ingrediënten tijdelijk staan. Blijft je huid branden, jeuken of pijn doen, bespreek de klachten dan met je huisarts.',
            link: ['Waar je op let bij een crème', '/journal/droge-huid-routine-verzorging'],
            source: ['Cleveland Clinic over de huidbarrière', 'https://health.clevelandclinic.org/skin-barrier'],
          },
          {
            id: 'vraag-barriere-creme',
            q: 'Welke crème kan ik gebruiken als mijn gezicht droog en trekkerig aanvoelt?',
            a: 'Kies een parfumvrije crème die je goed verdraagt en breng die direct na het wassen aan. Een crème of zalf houdt bij een erg droge huid meer vocht vast dan een dunne lotion. Je hoeft geen apart serum te kopen.',
            link: ['Vergelijk een lichte en een volle crème zonder parfum', '/shop/gezicht/zonder-parfum#vergelijken'],
            source: ['American Academy of Dermatology over crèmes en zalven', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
          {
            id: 'vraag-ceramiden',
            q: 'Wat doen ceramiden voor de huidbarrière?',
            a: 'Ceramiden zijn vetten in het buitenste laagje van je huid. Ze helpen daar om vocht vast te houden. Op een crème kun je namen als Ceramide NP of Ceramide AP tegenkomen. Bekijk de hele ingrediëntenlijst als je ook parfum wilt vermijden.',
            link: ['Bekijk de geselecteerde ingrediënten van de nachtcrème met ceramiden', '/products/ceramiden-nachtcreme#ingredienten'],
            source: ['Cleveland Clinic over ceramiden in de huid', 'https://health.clevelandclinic.org/ceramides'],
          },
          {
            id: 'vraag-douche-ingredienten',
            q: 'Welke ingrediënten kies ik voor mijn huidbarrière tijdens en na het douchen?',
            a: 'Houd het onder de douche bij lauw water en waar nodig een milde, parfumvrije reiniger. Kijk voor de verzorging erna naar de ingrediënten van je crème. De Amerikaanse dermatologenvereniging noemt voor een droge huid onder meer glycerine, dimethicone en jojobaolie. Je hoeft ze niet alle drie in één crème te zoeken.',
            link: ['Zo herken je parfum op het etiket', '/journal/parfumvrij-of-geurloos'],
            source: ['American Academy of Dermatology over ingrediënten voor een droge huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
          {
            id: 'vraag-barriere-douche',
            q: 'Hoe voorkom ik een trekkende huid na het douchen?',
            a: 'Douche vijf tot tien minuten met lauw water. Gebruik een milde, parfumvrije wasemulsie waar je die nodig hebt en dep je huid droog. Smeer meteen daarna een crème op de nog iets vochtige huid.',
            link: ['Kies een textuur voor na het douchen', '/routine/lichaam'],
            source: ['American Academy of Dermatology over een droge huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
          {
            id: 'vraag-barriere-serum',
            q: 'Kan ik een serum tegen fijne lijntjes gebruiken als mijn huidbarrière gevoelig aanvoelt?',
            a: 'Prikt zelfs je vertrouwde crème, laat een nieuw serum dan voorlopig staan. Houd het bij een milde reiniging, een crème die je verdraagt en zonbescherming. Vraag bij aanhoudende klachten advies van je huisarts.',
            link: ['Wat doet een crème voor droge lijntjes?', '/journal/droge-huid-routine-verzorging#vraag-droog-veroudering'],
            source: ['Cleveland Clinic over de huidbarrière', 'https://health.clevelandclinic.org/skin-barrier'],
          },
          {
            id: 'vraag-vochtverlies',
            q: 'Hoe beperkt een crème het vochtverlies gedurende de dag?',
            a: 'Glycerine helpt water vast te houden in de bovenste huidlaag. Vettige bestanddelen zoals vaseline leggen daar een laagje over dat verdamping afremt. Voelt je huid later op de dag weer droog, dan kun je opnieuw smeren.',
            link: ['Vergelijk lichte en volle gezichtscrèmes', '/shop/gezicht/gezichtscremes#vergelijken'],
            source: ['American Academy of Dermatology over een droge huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
          {
            id: 'vraag-barriere-versterken',
            q: 'Hoe kan ik mijn huidbarrière ondersteunen bij het wassen?',
            a: 'Begin bij één gewoonte. Staat de douche heet, draai de temperatuur omlaag. Trekt je huid direct na het wassen, probeer dan een milde, parfumvrije reiniger en breng daarna een crème aan. Vraag bij pijn, kloven of ontstoken plekken je huisarts om advies.',
            link: ['Waar let je op bij een reiniger?', '/shop/gezicht/reiniging#vergelijken'],
            source: ['American Academy of Dermatology over een droge huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
        ],
      },
    ],
    seo: {
      title: 'Huidbarrière herstellen: welke crème en routine passen?',
      description:
        'Zo verzorg je een droge, trekkerige huid in drie stappen. Lees het verschil tussen lotion, crème en zalf en wanneer je de huisarts belt.',
    },
  },
  {
    slug: 'niacinamide-serum-gids',
    title: 'Wat doet een serum met niacinamide?',
    date: 'Juni 2026',
    dateISO: '2026-06-01',
    category: 'Ingrediënten',
    image: '/journal-niacinamide.jpg',
    imageAlt: 'Doorzichtige pipetflacon in koelblauw licht',
    excerpt:
      'Niacinamide is een vorm van vitamine B3. Je vindt het in serums en crèmes. Kijk eerst op de achterkant van je dagcrème. Staat daar al Niacinamide, dan heb je misschien genoeg aan die ene stap.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://health.clevelandclinic.org/niacinamide',
        label: 'Cleveland Clinic over niacinamide',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products',
        label: 'American Academy of Dermatology over het uitproberen van nieuwe verzorging',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Vitamine B3 op het etiket',
      },
      {
        type: 'p',
        content:
          'Niacinamide is een vorm van vitamine B3. In de ingrediëntenlijst staat het doorgaans gewoon als Niacinamide. Pak eens een product dat je al gebruikt, bijvoorbeeld je dagcrème. Het kan erin zitten zonder dat het op de voorkant wordt genoemd.',
      },
      {
        type: 'h2',
        content: 'Waarom zit het in zoveel producten?',
      },
      {
        type: 'p',
        content:
          'Niacinamide kan de huidbarrière ondersteunen. Het wordt onder meer gebruikt in producten voor een ongelijkmatige teint en voor een huid waarop de poriën opvallen. Hoe het product aanvoelt en wat je ervan merkt, hangt ook af van de rest van de formule.',
      },
      {
        type: 'h2',
        content: 'Wat zegt een percentage?',
      },
      {
        type: 'p',
        content:
          'Het getal op de verpakking zegt hoeveel van een ingrediënt in de formule zit. Het zegt weinig over de textuur en voorspelt ook niet of je huid het prettig vindt. Een hoger percentage is geen reden op zich om over te stappen.',
      },
      {
        type: 'h2',
        content: 'Naast een hydraterend serum',
      },
      {
        type: 'p',
        content:
          'Staat er al niacinamide op je crème, dan kun je die na je hydraterende serum gebruiken. Je kunt ook eerst kijken hoe de crème op zichzelf bevalt. Voeg je een nieuw product toe, probeer het dan eerst op een klein stukje huid.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-niacinamide-acne',
            q: 'Is een serum met niacinamide geschikt bij acne?',
            a: 'Sommige mensen met een vette huid gebruiken niacinamide in hun verzorging. Controleer of het al in je crème zit en kijk of je de hele formule verdraagt. Bespreek pijnlijke puistjes of beginnende littekens met je huisarts.',
            link: ['In welke volgorde gebruik ik verzorging bij acne?', '/journal/skincare-routine-volgorde#vraag-volgorde-acne'],
            source: ['Cleveland Clinic over niacinamide', 'https://health.clevelandclinic.org/niacinamide'],
          },
          {
            id: 'vraag-niacinamide-werking',
            q: 'Waar is niacinamide goed voor?',
            a: 'Niacinamide is een vorm van vitamine B3 die de huidbarrière kan ondersteunen. Je komt het tegen in crèmes én serums. Kijk daarom ook op je dagcrème voordat je een extra serum zoekt.',
            link: ['Zo herken je niacinamide op je andere producten', '/journal/niacinamide-gevoelige-huid#vraag-niacinamide-dubbel'],
            source: ['Cleveland Clinic over niacinamide', 'https://health.clevelandclinic.org/niacinamide'],
          },
          {
            id: 'vraag-niacinamide-combineren',
            q: 'Waarmee kan ik mijn niacinamideserum combineren?',
            a: 'Begin met wat je al hebt. Breng je serum na het reinigen aan, gebruik daarna je vertrouwde crème en sluit overdag af met zonnebrand. Hyaluronzuur of ceramiden kunnen al in je crème zitten. Je hoeft daarvoor geen extra serum te kopen. Probeer één nieuw product tegelijk.',
            link: ['Wat als je ook hyaluronzuur gebruikt?', '/hyaluronzuur-serum/met-niacinamide#vraag-hyaluron-niacinamide'],
            source: ['Cleveland Clinic over niacinamide', 'https://health.clevelandclinic.org/niacinamide'],
          },
          {
            id: 'vraag-vitamine-c-niacinamide',
            q: 'Kan ik niacinamide en vitamine C combineren?',
            a: 'Die ingrediënten kunnen samen in een routine. Gebruik bijvoorbeeld een vitamine C-serum en daarna een crème waar al niacinamide in zit. Zijn beide producten nieuw voor je, probeer ze dan een voor een. Volg de aanwijzingen op beide verpakkingen.',
            link: ['Controleer of je crème al niacinamide bevat', '/journal/niacinamide-gevoelige-huid#vraag-niacinamide-dubbel'],
            source: ['Cleveland Clinic over niacinamide', 'https://health.clevelandclinic.org/niacinamide'],
          },
          {
            id: 'vraag-niacinamide-hyaluronzuur',
            q: 'Zijn niacinamide en hyaluronzuur hetzelfde?',
            a: 'Nee. Niacinamide is een vorm van vitamine B3. Hyaluronzuur is een vochtbinder. Je kunt beide namen op hetzelfde etiket tegenkomen.',
            link: ['Hoe herken je hyaluronzuur op een etiket?', '/journal/hyaluronzuur-serum-gids#vraag-hyaluronic-acid'],
          },
        ],
      },
    ],
    seo: {
      title: 'Niacinamide serum: wat doet het en welk percentage kies je?',
      description:
        'Niacinamide staat ook wel bekend als vitamine B3. Bekijk wat het in je serum doet, wat een percentage zegt en of het al in je crème zit.',
    },
  },
  {
    slug: 'vitamine-c-serum-gids',
    title: 'Wat doet een vitamine C-serum voor je huid?',
    date: 'Juni 2026',
    dateISO: '2026-06-05',
    category: 'Ingrediënten',
    image: '/journal-vitaminec.jpg',
    imageAlt: 'Pipet met goudkleurig serum naast een halve citroen',
    excerpt:
      'Een vitamine C-serum kan helpen bij donkere vlekjes. Let bij de keuze op de vorm van vitamine C in het flesje. Op het etiket kun je bijvoorbeeld Ascorbic Acid of Ascorbyl Glucoside tegenkomen.',
    featured: true,
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://health.clevelandclinic.org/vitamin-c-serum',
        label: 'Cleveland Clinic over vitamine C in een serum',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',
        label: 'American Academy of Dermatology over zonnebrand aanbrengen',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Een antioxidant in een klein flesje',
      },
      {
        type: 'p',
        content:
          'Vitamine C is een antioxidant. Je komt het onder andere tegen in producten voor een ongelijkmatige teint. Op een flacon staat soms Ascorbic Acid. Er bestaan ook afgeleide vormen met andere namen.',
      },
      {
        type: 'p',
        content:
          'Een vergelijking op percentage alleen is lastig als twee flacons verschillende vormen van vitamine C bevatten. Kijk ook naar de gebruiksaanwijzing en naar de ingrediënten die je zelf liever vermijdt.',
      },
      {
        type: 'h2',
        content: 'Wat komt eerst?',
      },
      {
        type: 'p',
        content:
          'Reinig je gezicht en volg de aanwijzingen op het serum. Gebruik daarna je gezichtscrème en sluit overdag af met zonbescherming.',
      },
      {
        type: 'p',
        content:
          'Gebruik je ook een hydraterende gel en wordt het te veel onder je make-up? Probeer die gel dan ’s avonds. Zo hoef je in de ochtend minder lagen over elkaar aan te brengen.',
      },
      {
        type: 'h2',
        content: 'Een andere kleur dan bij het openen',
      },
      {
        type: 'p',
        content:
          'Sommige formules met vitamine C zijn gevoelig voor lucht en licht. Sluit de fles na gebruik en volg het bewaaradvies. De ene formule is van zichzelf al geler dan de andere.',
      },
      {
        type: 'p',
        content:
          'Wordt een eerder heldere vloeistof duidelijk donkerder of verandert de geur? Controleer de houdbaarheid en vraag de fabrikant of je het product nog kunt gebruiken.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-vitamine-c-hoe-vaak',
            q: 'Hoe vaak gebruik je een vitamine C-serum?',
            a: 'Eén keer per dag kan, als het etiket dat aangeeft en je huid het serum goed verdraagt. Een praktisch moment is ’s ochtends na het wassen. Breng daarna crème en zonnebrand aan. Stop bij irritatie en kijk welke stap je net hebt veranderd.',
            link: ['Zo bouw je je ochtendroutine op', '/routine/ochtend'],
            source: ['Cleveland Clinic over vitamine C', 'https://health.clevelandclinic.org/vitamin-c-serum'],
          },
          {
            id: 'vraag-vitamine-c-werking',
            q: 'Waar is een vitamine C-serum goed voor?',
            a: 'Vitamine C is een antioxidant. Sommige formules met vitamine C kunnen donkere vlekjes geleidelijk helpen vervagen. Dat hangt onder meer af van de vorm van vitamine C. Je hebt overdag nog steeds zonbescherming nodig.',
            link: ['Lees meer over pigmentvlekken na een puistje', '/journal/pigmentvlekken-verminderen-serum#vraag-vitamine-c-pigment'],
            source: ['Cleveland Clinic over vitamine C', 'https://health.clevelandclinic.org/vitamin-c-serum'],
          },
          {
            id: 'vraag-vitamine-c-leeftijd',
            q: 'Vanaf welke leeftijd heb je een vitamine C-serum nodig?',
            a: 'Je hoeft op geen enkele leeftijd standaard een serum toe te voegen. Bedenk eerst wat je aan je verzorging wilt veranderen. Een milde reiniger, een passende crème en zonbescherming vormen al een basis.',
            link: ['Wat kun je weglaten uit je routine?', '/journal/waarom-minder-beter-werkt'],
            source: ['American Academy of Dermatology over de volgorde', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
          },
          {
            id: 'vraag-vitamine-c-etiket',
            q: 'Welke vorm van vitamine C staat er op het etiket?',
            a: 'Ascorbic Acid is ascorbinezuur. Ascorbyl Glucoside is een afgeleide vorm van vitamine C. Je vindt die tweede naam op de ingrediëntenlijst van het vitamine C-serum van MAUYI. Vergelijk percentages alleen als je weet over welke vorm het gaat.',
            link: ['Lees de ingrediënten van het vitamine C-serum', '/products/vitamine-c-serum'],
          },
          {
            id: 'vraag-vitamine-c-combineren',
            q: 'Wat kun je beter niet tegelijk met je vitamine C-serum gebruiken?',
            a: 'Start liever niet op dezelfde dag met vitamine C, retinol en een nieuwe peeling. Als je huid gaat prikken weet je dan moeilijk welk product de oorzaak is. Volg de aanwijzingen op de flacons. Een eenvoudige verdeling is vitamine C in de ochtend en, als je het al gebruikt en verdraagt, retinol in de avond.',
            link: ['Wat past er bij niacinamide?', '/journal/niacinamide-serum-gids#vraag-vitamine-c-niacinamide'],
            source: ['Cleveland Clinic over de volgorde van verzorging', 'https://health.clevelandclinic.org/proper-skin-care-product-order'],
          },
          {
            id: 'vraag-vitamine-c-volgorde',
            q: 'Wanneer gebruik je een vitamine C-serum in je routine?',
            a: 'Een praktisch moment is ’s ochtends na het reinigen, vóór je crème en zonnebrand. Gebruik je het serum liever ’s avonds, kijk eerst of de gebruiksaanwijzing dat toelaat. Gebruik je al retinol, dan kun je dat voor de avond bewaren.',
            link: ['Welke stap komt voor je make-up?', '/journal/zonnebescherming-skincare-routine#vraag-spf-volgorde'],
            source: ['Cleveland Clinic over vitamine C', 'https://health.clevelandclinic.org/vitamin-c-serum'],
          },
          {
            id: 'vraag-vitamine-c-zonnebrand',
            q: 'Heb ik na een vitamine C-serum nog zonnebrand nodig?',
            a: 'Ja. Je vitamine C-serum vervangt je zonnebrand niet. Breng overdag zonnebrand aan na je serum en crème en smeer buiten regelmatig opnieuw.',
            link: ['Wanneer breng ik zonnebrand aan?', '/journal/zonnebescherming-skincare-routine#vraag-spf-volgorde'],
            source: ['Cleveland Clinic over vitamine C en zonnebrand', 'https://health.clevelandclinic.org/vitamin-c-serum'],
          },
        ],
      },
    ],
    seo: {
      title: 'Wat doet vitamine C-serum en wanneer gebruik je het?',
      description:
        'Wat doet vitamine C voor je huid, hoe vaak gebruik je het serum en op welk moment? Met de volgorde voor crème en SPF en uitleg over Ascorbyl Glucoside.',
    },
  },
  {
    slug: 'hyaluronzuur-serum-gids',
    title: 'Wat doet een serum met hyaluronzuur voor je huid?',
    date: 'Juni 2026',
    dateISO: '2026-06-08',
    category: 'Ingrediënten',
    image: '/journal-hyaluronzuur.jpg',
    imageAlt: 'Transparante pipetflacon met belletjes in een blauw serum',
    excerpt:
      'Hyaluronzuur bindt water. Een dun serum gebruik je meestal vóór je crème. Staat er al Sodium Hyaluronate op je potje? Dan kun je die extra stap vaak overslaan.',
    updatedISO: '2026-12-22',
    readTime: '3 min',
    sources: [
      {
        url: 'https://health.clevelandclinic.org/how-to-choose-the-best-moisturizer-for-your-dry-skin',
        label: 'Cleveland Clinic over vochtbinders en gezichtscrèmes',
      },
      {
        url: 'https://pubmed.ncbi.nlm.nih.gov/22052267/',
        label: 'Onderzoek naar crèmes met verschillende vormen van hyaluronzuur',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Hoe houdt hyaluronzuur vocht vast?',
      },
      {
        type: 'p',
        content:
          'Staat er “Hyaluronic Acid Serum” op je flacon? Dat is de Engelse naam voor een serum met hyaluronzuur. Het helpt water vast te houden in de bovenste huidlaag. In veel serums en crèmes zit daarnaast glycerine, ook een vochtbinder.',
      },
      {
        type: 'h2',
        content: 'Drie namen op het etiket',
      },
      {
        type: 'p',
        content:
          'Hyaluronic Acid is de Engelse naam voor hyaluronzuur. Sodium Hyaluronate is het natriumzout ervan. Hydrolyzed Hyaluronic Acid bestaat uit kleinere deeltjes.',
      },
      {
        type: 'p',
        content:
          'Sodium PCA en Glycerin zijn ook vochtbinders. Zie je die namen op je etiket, dan vertellen ze je iets over de formule. Kijk voor hyaluronzuur zelf naar de drie namen hierboven.',
      },
      {
        type: 'h2',
        content: 'Heb je ook een serum nodig als je crème al hyaluronzuur bevat?',
      },
      {
        type: 'p',
        content:
          'Bevalt je crème en voelt je huid prettig aan? Dan kun je het daarbij laten. Wil je een dunne gel die je apart kunt doseren, bijvoorbeeld alleen op je wangen? Breng die vóór je crème aan. Het etiket laat zien welke ingrediënten erin zitten. De precieze hoeveelheid kun je er meestal niet uit aflezen.',
      },
      {
        type: 'comparison',
        content: {
          text: 'Een voordeligere flacon kan minder serum bevatten. Vergelijk de hyalurongel en het hydraterende serum per milliliter of vul de prijs van je eigen flacon in.',
          href: '/hyaluronzuur-serum#prijs',
          label: 'Bereken de prijs per ml',
        },
      },
      {
        type: 'h2',
        content: 'Hoe zit het met molecuulgewicht?',
      },
      {
        type: 'p',
        content:
          'Het molecuulgewicht vertelt iets over de grootte van de moleculen. In een studie brachten 76 vrouwen gedurende zestig dagen een crème met hyaluronzuur rond één oog aan. Bij het andere oog gebruikten ze de basiscrème ter vergelijking.',
      },
      {
        type: 'p',
        content:
          'De onderzoekers zagen een verbetering in hydratatie bij de onderzochte crèmes met verschillende molecuulgewichten. Zij hebben daarbij geen MAUYI-product getest. Aan de namen op een flacon kun je de uitkomst voor die specifieke formule niet aflezen.',
      },
      {
        type: 'h2',
        content: 'De gel onder je crème',
      },
      {
        type: 'p',
        content:
          'Breng na het reinigen een dun laagje aan en gebruik daarna je vertrouwde gezichtscrème. Voel je na het uitsmeren nog veel gel onder je vingertoppen, probeer dan de volgende keer een kleinere hoeveelheid.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-hyaluronic-acid',
            q: 'Wat doet Hyaluronic Acid voor je huid?',
            a: 'Hyaluronic Acid is de Engelse naam voor hyaluronzuur. Het bindt water in de bovenste huidlaag. Daardoor kan een droge huid tijdelijk soepeler aanvoelen. Op het etiket kun je ook Sodium Hyaluronate tegenkomen, een zout van hyaluronzuur.',
            link: ['Herken de verschillende namen op je etiket', '#etiketcheck'],
            source: ['Cleveland Clinic over hyaluronzuur', 'https://health.clevelandclinic.org/guide-to-facial-acids'],
          },
          {
            id: 'vraag-hyaluron-serum-creme',
            q: 'Werkt een serum met hyaluronzuur beter dan een crème?',
            a: 'Dat hangt af van wat je mist. Wil je één stap bij een droge huid, begin dan met een crème die ook vetten bevat. Wil je je huidige crème houden en iets lichts eronder dragen, dan kun je een dun serum proberen. Kijk eerst of je crème al hyaluronzuur bevat.',
            link: ['Vergelijk een serum met een dagcrème', '/hyaluronzuur-serum/serum-of-creme'],
            source: ['American Academy of Dermatology over een droge huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
          {
            id: 'vraag-gel-of-serum',
            q: 'Wat is het verschil tussen hyaluronzuur in een gel en in een serum?',
            a: 'De naam zegt vooral iets over de textuur. In de hyalurongel van MAUYI vind je naast natriumhyaluronaat ook aloë vera en witte thee. Het hydraterende serum is vloeibaarder en bevat onder meer betaïne en jojobaolie. Beide flacons bevatten 30 ml. Kies één textuur die prettig aanvoelt onder je eigen crème.',
            link: ['Leg de hyalurongel en het serum naast elkaar', '/shop/gezicht/serums#vergelijk-hyaluronzuur'],
          },
          {
            id: 'vraag-hyaluron-kiezen',
            q: 'Hoe kies ik een serum met hyaluronzuur?',
            a: 'Kijk eerst naar de stap erna. Onder een volle crème kun je een dun serum prettig vinden. Draag je foundation, probeer dan hoe de lagen over elkaar vallen. Vergelijk bij twee passende formules het parfum, de inhoud en de prijs per ml.',
            link: ['Vergelijk de formules naast elkaar', '/hyaluronzuur-serum#vergelijken'],
          },
          {
            id: 'vraag-parfumvrij-serum',
            q: 'Hoe herken ik een serum zonder parfum?',
            a: 'Controleer de ingrediëntenlijst op Parfum en Fragrance. In onze vergelijking kun je de producten filteren die de fabrikant als parfumvrij beschrijft.',
            link: ['Vergelijk serums met het parfumfilter', '/hyaluronzuur-serum#vergelijken'],
          },
          {
            id: 'vraag-hyaluron-puur',
            q: 'Hoeveel puur hyaluronzuur zit er in een serum?',
            a: 'Zoek op de flacon naar het percentage hyaluronzuur in het eindproduct. Staat er alleen “puur” of een percentage van een mix? Dan blijft de hoeveelheid hyaluronzuur onbekend. Ook de volgorde op het etiket geeft geen exact percentage. Ingrediënten onder 1% mogen in de EU onderling van plaats wisselen na de ingrediënten boven 1%.',
            link: ['Bekijk een rekenvoorbeeld met een complex van 2%', '/journal/hyaluronzuur-serum-gids#vraag-hyaluron-concentratie'],
            source: ['EU-cosmeticaverordening, artikel 19, lid 1, onder g (pdf)', 'https://eur-lex.europa.eu/legal-content/NL/TXT/PDF/?uri=CELEX%3A02009R1223-20260518#page=20'],
          },
          {
            id: 'vraag-hyaluron-vette-huid',
            q: 'Kan ik hyaluronzuur gebruiken als mijn huid vet is?',
            a: 'Ja. Ook een vette huid kan na het reinigen trekkerig aanvoelen. Hyaluronzuur helpt vocht vast te houden. Wil je vooral minder glans op je voorhoofd? Kijk dan of je product ook matteert. Probeer een dun laagje op je drogere wangen en gebruik daarna je crème.',
            link: ['Zo verdeel je de gel over je wangen en T-zone', '/hyaluronzuur-serum/vette-huid'],
            source: ['American Academy of Dermatology over verzorging van een vette huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin'],
          },
          {
            id: 'vraag-hyaluron-concentratie',
            q: 'Heb ik een serum met een hoge concentratie hyaluronzuur nodig?',
            a: 'Aan het hoogste percentage alleen kun je niet zien welk serum beter bij je past. Kijk eerst wat er gemeten is. Stel dat een serum voor 2% uit een complex bestaat en dat complex voor 10% uit hyaluronzuur. Dan levert het complex 0,2% hyaluronzuur in het serum. Dit is een rekenvoorbeeld. Zonder de samenstelling van het complex kun je die berekening niet maken.',
            link: ['Vergelijk een gel met een vloeibaar serum', '/hyaluronzuur-serum/gel-serum'],
          },
        ],
      },
    ],
    seo: {
      title: 'Hyaluronzuur serum: wat doet het en wanneer gebruik je het?',
      description:
        'Gebruik een hyaluronzuurserum vóór je crème. Vergelijk gel en serum, check je etiket en ontdek hoeveel hyaluronzuur er in een complex van 2% kan zitten.',
    },
  },
  {
    slug: 'huidverzorging-routine-ochtend-avond',
    title: 'Skincare in de ochtend en avond: wat komt eerst?',
    date: 'Juni 2026',
    dateISO: '2026-06-10',
    category: 'Routine',
    image: '/editorial-skin.jpg',
    imageAlt: 'Detail van een wang in warm daglicht',
    excerpt:
      'Begin ’s ochtends met reinigen, gebruik eventueel een dun serum en breng daarna je crème en zonnebrand aan. Make-up komt als laatste. Haal ’s avonds je make-up en zonnebrand weg en sluit af met crème.',
    updatedISO: '2026-12-22',
    readTime: '3 min',
    sources: [
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order',
        label: 'American Academy of Dermatology over de volgorde van huidverzorging',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',
        label: 'American Academy of Dermatology over zonnebrand aanbrengen',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'De volgorde van je skincare in de ochtend',
      },
      {
        type: 'ol',
        content: [
          'Was je gezicht met lauw water en een milde reiniger die je prettig vindt.',
          'Verdeel als je wilt een dun laagje hydraterend serum met je vingertoppen.',
          'Breng je gezichtscrème aan.',
          'Sluit je verzorging af met zonbescherming. Gebruik daarna eventueel make-up.',
        ],
      },
      {
        type: 'p',
        content:
          'Soms gaan producten onder foundation rollen. Probeer dan eerst wat minder serum of neem wat meer tijd tussen de lagen. Houd de aanbevolen hoeveelheid zonnebrand aan.',
      },
      {
        type: 'h2',
        content: 'Welke stap komt vóór je make-up?',
      },
      {
        type: 'comparison',
        content: {
          text: 'Zonnebrand is de laatste stap van je ochtendverzorging. Daarna kun je make-up aanbrengen. Komen er kleine rolletjes mee met je foundation?',
          href: '/hyaluronzuur-serum/onder-make-up',
          label: 'Bekijk wat je per laag kunt aanpassen',
        },
      },
      {
        type: 'h2',
        anchor: 'avondstappen',
        content: 'De volgorde van je skincare in de avond',
      },
      {
        type: 'ol',
        content: [
          'Verwijder make-up en zonnebrand en reinig je gezicht.',
          'Gebruik eventueel een dun serum op waterbasis. Een hydraterende gel uit je ochtendroutine kun je ook hier gebruiken als het etiket dat aangeeft.',
          'Breng je gezichtscrème aan. Gebruik je een olieserum dat bedoeld is als laatste stap? Breng dat dan na je crème aan.',
        ],
      },
      {
        type: 'comparison',
        content: {
          text: 'Liever een serum zonder retinol in de avond? Breng het serum met Bidens pilosa na het reinigen aan, vóór je eigen crème. Gebruik je liever alleen crème, dan kun je deze stap overslaan.',
          href: '/products/retinol-alternatief-serum',
          label: 'Bekijk het serum met Bidens pilosa',
        },
      },
      {
        type: 'h2',
        content: 'Als je een nieuw product toevoegt',
      },
      {
        type: 'p',
        content:
          'Laat je andere producten staan als je voor het eerst een serum probeert. Zo merk je beter hoe het laagje voelt. Een flacon die je dagelijks pakt mag gerust zichtbaar op de plank, zolang het bewaaradvies dat toelaat.',
      },
      {
        type: 'h2',
        content: 'Een product op recept',
      },
      {
        type: 'p',
        content:
          'Volg de volgorde en frequentie die je arts of apotheker heeft aangegeven. Vraag waar je andere verzorgingsproducten in die volgorde passen.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-ochtend-hydratatie',
            q: 'Hoe bouw ik een hydraterende ochtendroutine op?',
            a: 'Was je gezicht met lauw water. Gebruik eventueel een dun hydraterend serum, daarna een crème die je huid prettig laat aanvoelen. Eindig met zonnebrand, vóór je make-up. Trekt je huid na het wassen, kijk dan ook naar je reiniger en de temperatuur van het water.',
            link: ['Kies een crème op textuur', '/routine/creme-kiezen'],
            source: ['American Academy of Dermatology over een droge huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
          {
            id: 'vraag-routine-opbouw',
            q: 'Hoe bouw je je huidverzorging stap voor stap op?',
            a: 'Begin ’s ochtends met reinigen, crème en zonbescherming. Verwijder ’s avonds make-up en zonnebrand, reinig je gezicht en breng crème aan. Bevalt dat, voeg dan alleen iets toe als je weet wat je mist. Probeer één nieuw product tegelijk.',
            link: ['Kies voor elke stap een product of sla de extra’s over', '/routine/ochtend'],
            source: ['American Academy of Dermatology over de volgorde', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
          },
          {
            id: 'vraag-volgorde-avond',
            q: 'Welke volgorde gebruik je ’s avonds voor een serum, crème en olie?',
            a: 'Breng na het reinigen eerst een dun serum op waterbasis aan en daarna je crème. Bij het MAUYI-olieserum met bakuchiol komen drie tot vier druppels als laatste. Je kunt ook één serum kiezen. Kijk op het etiket waar het in je routine past.',
            link: ['Bekijk het gebruik van het olieserum met bakuchiol', '/products/olieserum-retinol-alternatief#vraag-hoe-verschilt-dit-van-een-serum-op-waterbasis'],
          },
          {
            id: 'vraag-vitamine-c-ochtend-avond',
            q: 'Gebruik ik vitamine C-serum in de ochtend of avond?',
            a: 'De ochtend is een praktisch moment. Breng je vitamine C-serum na het reinigen aan, gevolgd door crème en zonnebrand. Gebruik je het liever in de avond, kijk dan of de gebruiksaanwijzing van je serum dat toelaat.',
            link: ['Hoe vaak gebruik ik vitamine C-serum?', '/journal/vitamine-c-serum-gids#vraag-vitamine-c-hoe-vaak'],
            source: ['Cleveland Clinic over vitamine C in je routine', 'https://health.clevelandclinic.org/vitamin-c-serum'],
          },
          {
            id: 'vraag-serum-moment',
            q: 'Gebruik je een serum in de ochtend of de avond?',
            a: 'Een hydraterend serum past op beide momenten. Draag je overdag al meerdere lagen onder je make-up, probeer het dan ’s avonds. Vitamine C past vaak in de ochtend. Gebruik je retinol, kies dan de avond en volg het etiket.',
            link: ['Zo begin je met retinol in de avond', '/journal/retinol-beginners-gids#vraag-retinol-avond'],
            source: ['American Academy of Dermatology over retinoïden', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'],
          },
          {
            id: 'vraag-creme-ochtend-avond',
            q: 'Kan ik dezelfde moisturizer in de ochtend en avond gebruiken?',
            a: 'Ja, een gewone gezichtscrème die je goed verdraagt kun je vaak op beide momenten gebruiken. Controleer of de crème bedoeld is voor een specifiek moment. Een crème met zonfilter bewaar je voor overdag en een crème met retinol gebruik je doorgaans ’s avonds.',
            link: ['Vergelijk gezichtscrèmes voor dag en nacht', '/shop/gezicht/gezichtscremes#vergelijken'],
            source: ['American Academy of Dermatology over de volgorde', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
          },
          {
            id: 'vraag-lichaamsverzorgingsroutine',
            q: 'Hoe ziet een eenvoudige lichaamsverzorgingsroutine eruit?',
            a: 'Douche kort met lauw water en dep je huid droog. Breng op droge plekken meteen een crème aan. Heb je al een crème die goed bevalt, dan hoef je daar geen bodyserum of olie aan toe te voegen.',
            link: ['Vergelijk vier texturen en geuren voor na het douchen', '/routine/lichaam'],
            source: ['Thuisarts over douchen en insmeren bij een droge huid', 'https://www.thuisarts.nl/droge-huid/ik-heb-droge-huid'],
          },
          {
            id: 'vraag-bodylotion',
            q: 'Wanneer gebruik je bodylotion, in de ochtend of de avond?',
            a: 'Neem je douche als uitgangspunt. Dep je huid droog en smeer direct daarna, als je huid nog iets vochtig is. Douche je ’s avonds, dan is dat dus een goed moment. Op droge plekken kun je later opnieuw smeren.',
            link: ['Bekijk de bodycrème met panthenol en komkommergeur', '/products/bodycreme-ureum-panthenol'],
            source: ['American Academy of Dermatology over een droge huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
          {
            id: 'vraag-routine-voorjaar',
            q: 'Wat verander ik in het voorjaar aan mijn routine?',
            a: 'Ga af op hoe je huid aanvoelt. Voelt je wintercrème overdag te vol onder zonnebrand of make-up, gebruik haar dan ’s avonds en probeer overdag een lichtere textuur. Je reiniger kan blijven als die prettig aanvoelt. Houd zonbescherming in je ochtendroutine.',
            link: ['Vergelijk lichte en volle crèmes', '/shop/gezicht/gezichtscremes#vergelijken'],
            source: ['American Academy of Dermatology over zonbescherming', 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen'],
          },
          {
            id: 'vraag-serum-kiezen',
            q: 'Wat voor serum heb ik nodig?',
            a: 'Bedenk eerst wat je aan je huidige routine mist. Wil je iets lichts onder je crème, kijk dan eens naar een hydraterend serum. Voor een extra stap met een antioxidant kun je vitamine C overwegen. Als je tevreden bent met je crème kun je een serum overslaan.',
            link: ['Beantwoord vier vragen over je routine', '/serumtest'],
          },
          {
            id: 'vraag-ochtend-haast',
            q: 'Wat kan ik in mijn ochtendroutine overslaan als ik haast heb?',
            a: 'Gebruik het serum alleen in de avond als je overdag liever een kortere routine hebt.',
            link: ['Welke producten horen bij de basis?', '/journal/skincare-routine-volgorde#vraag-volgorde-basis'],
            source: ['American Academy of Dermatology over een eenvoudige routine', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget'],
          },
          {
            id: 'vraag-wachttijd-serum',
            q: 'Hoe lang wacht ik tussen mijn serum en crème?',
            a: 'Je kunt verder als het serum niet meer over je gezicht schuift. Kijk op het etiket of er voor jouw product een wachttijd geldt.',
            link: ['Wat als mijn verzorging gaat rollen?', '/hyaluronzuur-serum/onder-make-up#vraag-serum-rolletjes'],
          },
        ],
      },
    ],
    seo: {
      title: 'Volgorde skincare: 4 stappen in de ochtend, 3 in de avond',
      description:
        'Wat komt eerst, serum of dagcrème? Bekijk de volgorde in vier ochtendstappen en drie avondstappen, van reinigen tot SPF of nachtcrème.',
    },
  },
  {
    slug: 'retinol-niacinamide-samen-gebruiken',
    title: 'Kun je niacinamide en retinol samen gebruiken?',
    date: 'Juni 2026',
    dateISO: '2026-06-14',
    category: 'Ingrediënten',
    image: '/journal-retinol-niacinamide.jpg',
    imageAlt: 'Witte pompflacon en pipetflesje naast elkaar op travertijn',
    excerpt:
      'Je kunt de producten over de dag verdelen. Gebruik bijvoorbeeld niacinamide in de ochtend en retinol in de avond. Lees eerst de aanwijzingen van beide producten.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://health.clevelandclinic.org/niacinamide',
        label: 'Cleveland Clinic over niacinamide',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
        label: 'American Academy of Dermatology over het gebruik van retinoïden',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care',
        label: 'American Academy of Dermatology over zwangerschap en huidverzorging',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Begin aan de achterkant van de verpakking',
      },
      {
        type: 'p',
        content:
          'Retinol is een vorm van vitamine A. Niacinamide is een vorm van vitamine B3. Op het etiket zie je ze meestal onder diezelfde namen. Soms zitten beide stoffen al in één formule.',
      },
      {
        type: 'p',
        content:
          'Een crème die je na je retinol aanbrengt kan dus al niacinamide bevatten, ook als het woord niet op de voorkant van de tube staat.',
      },
      {
        type: 'h2',
        content: 'Samen gebruiken of verdelen?',
      },
      {
        type: 'p',
        content:
          'Niacinamide en retinol komen in dezelfde routine voor. De samenstelling van je producten en hoe je huid erop reageert, bepalen wat prettig is. Volg de aanwijzingen op de verpakking van beide producten.',
      },
      {
        type: 'p',
        content:
          'Een voorbeeld is een ochtend met een niacinamideproduct, je gebruikelijke crème en zonbescherming. Voor de avond blijft dan je product met retinol over. Je kunt zo ook voorkomen dat je te veel texturen over elkaar aanbrengt.',
      },
      {
        type: 'h2',
        content: 'Voeg één ding per keer toe',
      },
      {
        type: 'p',
        content:
          'Gebruik je beide producten voor het eerst, laat dan wat tijd tussen de twee veranderingen. Niacinamide biedt geen garantie tegen een droge of geïrriteerde huid door retinol.',
      },
      {
        type: 'p',
        content:
          'Gebruik geen retinoïden tijdens de zwangerschap. Vraag bij een huidaandoening of medicatie eerst advies aan je arts of apotheker.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-niacinamide-of-retinol',
            q: 'Retinol of niacinamide, wat kies je bij een ongelijkmatige huidtint?',
            a: 'Wil je je routine eenvoudig houden? Kijk dan eerst of er al niacinamide in je crème zit. Voor sommige formules met niacinamide is een effect op donkere vlekjes onderzocht. Retinol kan ook helpen bij een ongelijkmatige teint, maar kan je huid uitdrogen en irriteren. Bouw het gebruik ’s avonds rustig op en gebruik overdag zonbescherming. Gebruik geen retinol tijdens de zwangerschap.',
            link: ['Bekijk de ingrediënten van de gelcrème met niacinamide', '/products/gelcreme-niacinamide#ingredienten'],
            source: ['Cleveland Clinic over niacinamide en donkere vlekjes', 'https://health.clevelandclinic.org/niacinamide'],
          },
          {
            id: 'vraag-niacinamide-moment',
            q: 'Kan ik ’s ochtends niacinamide en ’s avonds retinol gebruiken?',
            a: 'Dat is een praktische verdeling als je beide producten al goed verdraagt. Gebruik overdag ook zonbescherming. Begin je net met retinol, houd dan de rest van je routine vertrouwd zodat je een reactie kunt herkennen.',
            link: ['Moet mijn crème voor of na retinol?', '/journal/retinol-beginners-gids#vraag-retinol-creme'],
            source: ['American Academy of Dermatology over retinoïden', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'],
          },
          {
            id: 'vraag-retinol-combineren',
            q: 'Wat kun je beter niet combineren als je begint met retinol?',
            a: 'Begin op een avond zonder scrub of peeling. Gebruik daarnaast alleen verzorging die je al goed verdraagt. Start je verschillende actieve producten tegelijk, dan is het lastig om te achterhalen waar je huid op reageert. Bespreek combinaties met een voorgeschreven product eerst met je arts of apotheker.',
            link: ['Wat kun je doen als je huid prikt of jeukt?', '/journal/retinol-bijwerkingen-gevoelige-huid#vraag-retinol-jeuk'],
            source: ['American Academy of Dermatology over retinoïden', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'],
          },
          {
            id: 'vraag-retinol-niacinamide-mengen',
            q: 'Kan ik retinol en niacinamide in mijn hand mengen?',
            a: 'Breng retinol en niacinamide apart aan volgens de aanwijzingen op de verpakking. Je kunt niacinamide ook in de ochtend gebruiken en retinol in de avond.',
            link: ['Zo verdeel je beide producten over de dag', '/journal/retinol-niacinamide-samen-gebruiken#vraag-niacinamide-moment'],
          },
          {
            id: 'vraag-retinol-etiket',
            q: 'Hoe herken ik retinol in een crème?',
            a: 'Kijk naar Retinol in de ingrediëntenlijst. Twijfel je over verwante namen of een product op recept, laat het etiket dan aan je apotheker zien.',
            link: ['Zo lees je het percentage retinol', '/journal/retinol-beginners-gids#vraag-retinol-concentratie'],
            source: ['American Academy of Dermatology over retinol en vitamine A', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'],
          },
        ],
      },
    ],
    seo: {
      title: 'Niacinamide en retinol samen gebruiken: welke volgorde?',
      description:
        'Niacinamide in de ochtend en retinol in de avond? Bekijk een voorbeeld en controleer of je crème al een van beide ingrediënten bevat.',
    },
  },
  {
    slug: 'pigmentvlekken-verminderen-serum',
    title: 'Hoe ontstaat een donkere vlek na een puistje?',
    date: 'Juni 2026',
    dateISO: '2026-06-16',
    category: 'Huidverzorging',
    image: '/journal-pigmentvlekken.jpg',
    imageAlt: 'Zonlicht valt schuin over een wang en de neusbrug',
    excerpt:
      'De huid kan na een ontsteking donkerder blijven. Let op de kleur én op het oppervlak van de plek. Bij twijfel kan je huisarts meekijken.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots',
        label: 'American Academy of Dermatology over donkere vlekken',
      },
      {
        url: 'https://www.aad.org/public/diseases/acne/derm-treat/scars/symptoms',
        label: 'American Academy of Dermatology over littekens na acne',
      },
      {
        url: 'https://www.thuisarts.nl/plekje-op-huid/ik-wil-mijn-huid-zelf-controleren-op-vlekjes-en-plekjes',
        label: 'Thuisarts over het controleren van vlekjes en plekjes',
      },
      {
        url: 'https://www.thuisarts.nl/plekje-op-huid/ik-heb-plekje-op-mijn-huid-en-wil-weten-wat-is',
        label: 'Thuisarts over een nieuw of veranderend plekje',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Een verkleuring na ontsteking',
      },
      {
        type: 'p',
        content:
          'Na een ontsteking kan er meer pigment op die plek achterblijven. Dat heet postinflammatoire hyperpigmentatie. Dit kan bij verschillende huidtinten voorkomen en valt bij een donkere huid vaak extra op.',
      },
      {
        type: 'p',
        content:
          'Een vlak plekje met een andere kleur verschilt van een litteken waarbij het huidoppervlak verdiept of verdikt is. Soms zie je beide op dezelfde plek.',
      },
      {
        type: 'h2',
        content: 'Voorkom extra irritatie',
      },
      {
        type: 'p',
        content:
          'Een branderig gevoel bij het aanbrengen van een product kan een teken van irritatie zijn. Dat kan bestaande verkleuringen juist opvallender maken. Gebruik een milde verzorging en laat het product dat irriteert weg.',
      },
      {
        type: 'p',
        content:
          'Komen er steeds nieuwe ontstekingen bij? Bespreek de puistjes met je huisarts. Het behandelen van de oorzaak kan ook helpen om nieuwe vlekjes te voorkomen.',
      },
      {
        type: 'h2',
        content: 'De rol van zonbescherming',
      },
      {
        type: 'p',
        content:
          'Zonlicht kan donkere plekken zichtbaarder maken. Bescherm de huid met schaduw, kleding en een breedspectrumzonnebrand met minimaal SPF 30. De American Academy of Dermatology noemt bij een donkere huid ook getinte zonnebrand met ijzeroxiden voor bescherming tegen zichtbaar licht.',
      },
      {
        type: 'h2',
        content: 'Wanneer is een vlek reden om te bellen?',
      },
      {
        type: 'p',
        content:
          'Laat een nieuw of veranderend plekje waarover je twijfelt door de huisarts bekijken. Doe dat zeker als een plek groter wordt, van vorm of kleur verandert of bloedt.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-vitamine-c-pigment',
            q: 'Wat doet vitamine C voor pigmentvlekken?',
            a: 'Vitamine C kan bij sommige oppervlakkige, donkere verkleuringen helpen om de kleur geleidelijk te laten vervagen. Het resultaat hangt af van de oorzaak en de formule. Bescherm de huid tegen de zon en laat een nieuwe of veranderende plek beoordelen door je huisarts.',
            link: ['Hoe vaak past vitamine C in een routine?', '/journal/vitamine-c-serum-gids#vraag-vitamine-c-hoe-vaak'],
            source: ['American Academy of Dermatology over pigmentvlekken', 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots'],
          },
          {
            id: 'vraag-niacinamide-pigment',
            q: 'Wat doet niacinamide bij pigmentvlekken?',
            a: 'In onderzoek met bepaalde formules met 5% niacinamide werden sommige donkere vlekjes lichter. Dat resultaat kun je niet voorspellen op basis van de ingrediëntnaam op een flacon. Laat een nieuwe of veranderende plek beoordelen door je huisarts.',
            link: ['Wat vertelt het etiket over niacinamide?', '/journal/niacinamide-serum-gids#vraag-niacinamide-werking'],
            source: ['Cleveland Clinic over niacinamide en donkere vlekjes', 'https://health.clevelandclinic.org/niacinamide'],
          },
          {
            id: 'vraag-retinol-pigment',
            q: 'Helpt retinol tegen pigmentvlekken na puistjes?',
            a: 'Retinol kan sommige donkere vlekjes geleidelijk lichter maken. Irritatie kan juist nieuwe verkleuring geven. Bescherm de huid dagelijks tegen de zon en laat een nieuwe of veranderende plek eerst beoordelen door je huisarts. Vermijd retinol tijdens de zwangerschap.',
            link: ['Hoe herken je het verschil tussen een vlek en een litteken?', '/journal/acne-littekens-verminderen#vraag-restacne'],
            source: ['American Academy of Dermatology over pigmentvlekken', 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots'],
          },
          {
            id: 'vraag-duur-donkere-vlek',
            q: 'Hoe lang blijft een donkere vlek na een puistje zichtbaar?',
            a: 'Als de ontsteking voorbij is, duurt het vaak zes tot twaalf maanden voordat een vlakke vlek die enkele tinten donkerder is dan je eigen huid vervaagt. Dieper gelegen pigment kan langer zichtbaar blijven. Laat een veranderend plekje bij twijfel beoordelen door je huisarts.',
            link: ['Wat als je ook een putje voelt?', '/journal/acne-littekens-verminderen#vraag-littekens-verdwijnen'],
            source: ['American Academy of Dermatology over de duur van verkleuringen', 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots'],
          },
          {
            id: 'vraag-hydratatie-pigment',
            q: 'Helpt een hydraterend serum tegen pigment?',
            a: 'Een serum met vochtbinders is bedoeld voor hydratatie. Voor een specifieke verkleuring kan een arts beoordelen wat zinvol is.',
            link: ['Hoe lang blijft een donker vlekje zichtbaar?', '/journal/pigmentvlekken-verminderen-serum#vraag-duur-donkere-vlek'],
          },
        ],
      },
    ],
    seo: {
      title: 'Wat kun je doen aan pigmentvlekken na puistjes?',
      description:
        'Wat kunnen vitamine C en retinol doen bij een donkere vlek na een puistje? Lees wanneer je een plekje laat beoordelen.',
    },
  },
  {
    slug: 'retinol-bijwerkingen-gevoelige-huid',
    title: 'Jeuk of schilfers na retinol. Wat nu?',
    date: 'Juni 2026',
    dateISO: '2026-06-18',
    category: 'Huidverzorging',
    image: '/journal-retinol-bijwerkingen.jpg',
    imageAlt: 'Witte tulp op licht linnen tegen een roze achtergrond',
    excerpt:
      'Retinol kan je huid uitdrogen en laten jeuken. Pauzeer een irriterend cosmetisch serum. Gebruik je een middel op recept, overleg dan met je arts of apotheker.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
        label: 'American Academy of Dermatology over het gebruik van retinoïden',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products',
        label: 'American Academy of Dermatology over het uitproberen van nieuwe verzorging',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care',
        label: 'American Academy of Dermatology over zwangerschap en huidverzorging',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Neem irritatie serieus',
      },
      {
        type: 'p',
        content:
          'Een cosmetisch product met retinol kan de huid uitdrogen en irriteren. Dat is een reden om het gebruik te onderbreken. Je hoeft niet eerst door een pijnlijke periode heen om resultaat te kunnen zien.',
      },
      {
        type: 'p',
        content:
          'Gebruik je een product op voorschrift? Neem dan contact op met de voorschrijver of de apotheek over de klachten en het vervolg.',
      },
      {
        type: 'h2',
        content: 'Kijk naar wat er nog meer veranderde',
      },
      {
        type: 'p',
        content:
          'Heb je net een andere reiniger gekocht of ben je ook begonnen met een scrub? Noteer welke producten je de afgelopen dagen hebt gebruikt. Bewaar de doosjes of maak een foto van de etiketten. Dat helpt ook als je advies vraagt.',
      },
      {
        type: 'h2',
        content: 'Een eenvoudige basis',
      },
      {
        type: 'p',
        content:
          'Kies voor een milde reiniger en een crème die je al goed verdraagt. Bescherm je gezicht overdag tegen de zon. Bij een droge of sterk reagerende huid kunnen retinoïden een ongeschikte keuze zijn. Vraag advies voordat je opnieuw begint.',
      },
      {
        type: 'p',
        content:
          'Blijven de klachten bestaan of heb je een heftige reactie, neem dan contact op met je huisarts. Gebruik geen retinoïden tijdens de zwangerschap.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-retinol-jeuk',
            q: 'Kan retinol jeuk of een schilferige huid veroorzaken?',
            a: 'Ja, retinol kan uitdroging, jeuk en roodheid geven. Pauzeer een irriterend cosmetisch serum en gebruik de milde verzorging die je al goed verdroeg. Neem bij hevige of aanhoudende klachten contact op met je huisarts. Overleg bij een middel op recept met de voorschrijver.',
            link: ['Lees meer over een snel reagerende huid', '/journal/huidbarriere-herstellen#vraag-barriere-herstel'],
            source: ['Cleveland Clinic over het gebruik van retinol', 'https://my.clevelandclinic.org/health/treatments/23293-retinol'],
          },
          {
            id: 'vraag-retinol-reactie',
            q: 'Waarom reageert mijn huid ineens op alles wat ik gebruik?',
            a: 'Een geïrriteerde huid kan prikken bij het aanbrengen van een crème die eerder prettig voelde. Kijk welke nieuwe stappen of combinaties je hebt gebruikt en laat extra scrubs en serums voorlopig staan. Een arts kan helpen de oorzaak te achterhalen als het aanhoudt.',
            link: ['Zo houd je je verzorging eenvoudig', '/journal/waarom-minder-beter-werkt#vraag-korte-routine'],
            source: ['Cleveland Clinic over de huidbarrière', 'https://health.clevelandclinic.org/skin-barrier'],
          },
          {
            id: 'vraag-retinol-werking',
            q: 'Wat doet retinol voor je huid?',
            a: 'Retinol is een vorm van vitamine A die je tegenkomt in producten voor fijne lijntjes, huidtextuur en een ongelijkmatige teint. Een droge of rode huid is geen maat voor de werking. Bij huidallergieën of veel roodheid is het verstandig om eerst advies te vragen.',
            link: ['Lees het verschil tussen retinol en bakuchiol', '/journal/bakuchiol-vs-retinol'],
            source: ['American Academy of Dermatology over retinoïden', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'],
          },
          {
            id: 'vraag-retinol-acne',
            q: 'Is een cosmetisch retinolserum een behandeling voor acne?',
            a: 'Bij acne kan een arts een geneesmiddel met een retinoïde voorschrijven. Een cosmetisch serum heeft een andere samenstelling en dosering. Bespreek aanhoudende puistjes of beginnende littekens met je huisarts voordat je zelf meerdere producten combineert.',
            link: ['Lees hoe verzorging naast een acnebehandeling past', '/journal/skincare-routine-volgorde#vraag-volgorde-acne'],
            source: ['Thuisarts over acne', 'https://www.thuisarts.nl/acne/ik-heb-puistjes-acne-wat-kan-ik-doen'],
          },
          {
            id: 'vraag-retinol-prikken',
            q: 'Moet een retinolproduct prikken?',
            a: 'Nee. Prikken is geen maat voor de werking van verzorging.',
            link: ['Wat kun je doen als retinol irriteert?', '/journal/retinol-bijwerkingen-gevoelige-huid#vraag-retinol-reactie'],
            source: ['Cleveland Clinic over retinol en irritatie', 'https://my.clevelandclinic.org/health/treatments/23293-retinol'],
          },
          {
            id: 'vraag-gel-irritatie',
            q: 'Helpt een hydraterende gel bij irritatie door retinol?',
            a: 'Een gel kan prettig aanvoelen, maar lost de oorzaak van irritatie niet op. Pauzeer de irriterende cosmetica en gebruik verzorging die je al goed verdraagt.',
            link: ['Wat doe ik bij jeuk of schilfers?', '/journal/retinol-bijwerkingen-gevoelige-huid#vraag-retinol-jeuk'],
            source: ['Cleveland Clinic over retinol en irritatie', 'https://my.clevelandclinic.org/health/treatments/23293-retinol'],
          },
        ],
      },
    ],
    seo: {
      title: 'Jeuk en andere bijwerkingen van retinol',
      description:
        'Droogte, roodheid of schilfers na retinol? Ga na wat er in je routine veranderde en lees wanneer je beter advies kunt vragen.',
    },
  },
  {
    slug: 'porieen-verkleinen-tips',
    title: 'Kun je je poriën verkleinen?',
    date: 'Juni 2026',
    dateISO: '2026-06-12',
    category: 'Huidverzorging',
    image: '/journal-porieen.jpg',
    imageAlt: 'De huid van neus en wang van dichtbij, naast de bovenlip',
    excerpt:
      'Hoe zichtbaar je poriën zijn, kan per dag verschillen. Een glimmende neus onder een felle badkamerlamp valt bijvoorbeeld extra op. Hard scrubben kan je huid irriteren.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/face/treat-large-pores',
        label: 'American Academy of Dermatology over zichtbare poriën',
      },
      {
        url: 'https://health.clevelandclinic.org/niacinamide',
        label: 'Cleveland Clinic over niacinamide',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Wat je in de spiegel ziet',
      },
      {
        type: 'p',
        content:
          'Poriën zijn normale openingen in je huid. Als talg en huidcellen zich ophopen, kunnen ze meer opvallen. Ook het harde zijlicht bij een raam maakt reliëf duidelijker zichtbaar dan het zachte licht in de badkamer.',
      },
      {
        type: 'h2',
        content: 'Waarom harder wassen averechts kan werken',
      },
      {
        type: 'p',
        content:
          'Een grove scrub of stevig wrijven met een handdoek kan de huid irriteren. Daardoor kan de structuur juist zichtbaarder worden. Gebruik lauw water en je vingertoppen om je gezicht voorzichtig te wassen.',
      },
      {
        type: 'h2',
        content: 'Waar let je op bij een crème?',
      },
      {
        type: 'p',
        content:
          'Zoek naar de aanduiding niet-comedogeen als je gemakkelijk verstopte poriën krijgt. Die aanduiding geeft aan dat de formule bedoeld is om de poriën zo min mogelijk te verstoppen. Je kunt aan de dikte van een crème of gel alleen niet zien of dat zo is.',
      },
      {
        type: 'h2',
        content: 'En een serum?',
      },
      {
        type: 'p',
        content:
          'Niacinamide wordt onder andere gebruikt om poriën minder te laten opvallen. Hyaluronzuur bindt vocht. Dat zijn verschillende functies. Je hoeft ze niet allebei in een apart flesje te kopen.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-porien-reinigen',
            q: 'Hoe reinig ik een glimmende neus zonder hard te scrubben?',
            a: 'Verdeel een zachte reiniger met je vingertoppen, spoel met lauw water en dep droog. Als je huid na het wassen strak aanvoelt, kijk dan eens hoeveel reiniger je gebruikt. Hard boenen kan je huid irriteren.',
            link: ['Welke reiniger past bij je?', '/shop/gezicht/reiniging#vergelijken'],
            source: ['Thuisarts over acne', 'https://www.thuisarts.nl/acne/ik-heb-puistjes-acne-wat-kan-ik-doen'],
          },
          {
            id: 'vraag-verstopte-porien',
            q: 'Wat kan ik doen aan verstopte poriën?',
            a: 'Was je gezicht met lauw water en een zachte reiniger. Gebruik je vingertoppen, vermijd hard scrubben en knijp mee-eters niet uit. Kijk bij je crème en make-up of er ‘niet-comedogeen’ op de verpakking staat. Dat betekent dat de formule bedoeld is om de poriën zo min mogelijk te verstoppen.',
            link: ['Waar let je op bij een reiniger?', '/shop/gezicht/reiniging#vergelijken'],
            source: ['American Academy of Dermatology over verstopte poriën', 'https://www.aad.org/public/everyday-care/skin-care-secrets/face/treat-large-pores'],
          },
          {
            id: 'vraag-porien-wangen',
            q: 'Wat kan ik doen aan grove poriën op mijn wangen?',
            a: 'Was je wangen met lauw water en een milde reiniger. Masseer met je vingertoppen, zonder te schrobben. Laat mee-eters met rust. Knijpen en hard scrubben kunnen je huid irriteren, waardoor poriën juist meer opvallen. Gebruik overdag zonbescherming.',
            link: ['Hoe kies ik een milde reiniger?', '/shop/gezicht/reiniging#vergelijken'],
            source: ['Advies over zichtbare poriën van de American Academy of Dermatology', 'https://www.aad.org/public/everyday-care/skin-care-secrets/face/treat-large-pores'],
          },
          {
            id: 'vraag-niacinamide-porien',
            q: 'Kan niacinamide poriën minder zichtbaar maken?',
            a: 'Niacinamide kan de glans van de huid helpen verminderen. Daardoor kunnen poriën minder opvallen. Ze blijven een normaal onderdeel van je huid. Controleer eerst of je al niacinamide gebruikt in je crème of serum.',
            link: ['Wat doet niacinamide in een serum?', '/journal/niacinamide-serum-gids#vraag-niacinamide-werking'],
            source: ['Cleveland Clinic over niacinamide', 'https://health.clevelandclinic.org/niacinamide'],
          },
          {
            id: 'vraag-porien-verdwijnen',
            q: 'Kan ik poriën helemaal laten verdwijnen?',
            a: 'Poriën horen bij de huid. Je kunt soms beïnvloeden hoe zichtbaar ze zijn, bijvoorbeeld door irritatie en verstopping te beperken.',
            link: ['Hoe reinig ik mijn gezicht?', '/journal/porieen-verkleinen-tips#vraag-porien-reinigen'],
            source: ['American Academy of Dermatology over zichtbare poriën', 'https://www.aad.org/public/everyday-care/skin-care-secrets/face/treat-large-pores'],
          },
          {
            id: 'vraag-porien-uitknijpen',
            q: 'Kan ik verstopte poriën uitknijpen?',
            a: 'Knijp je poriën liever niet uit. Dat kan je huid irriteren en poriën juist meer laten opvallen. Vraag bij hardnekkige verstoppingen of acne advies aan je huisarts.',
            link: ['Wat kun je doen bij verstopte poriën?', '/journal/porieen-verkleinen-tips#vraag-verstopte-porien'],
            source: ['American Academy of Dermatology over zichtbare poriën', 'https://www.aad.org/public/everyday-care/skin-care-secrets/face/treat-large-pores'],
          },
        ],
      },
    ],
    seo: {
      title: 'Kun je poriën verkleinen of minder laten opvallen?',
      description:
        'Waarom lijken poriën op je neus soms groter? Lees wat talg, reinigen en de keuze van je gezichtscrème met zichtbare poriën te maken hebben.',
    },
  },
  {
    slug: 'skincare-routine-volgorde',
    title: 'In welke volgorde breng je huidverzorging aan?',
    date: 'Juni 2026',
    dateISO: '2026-06-02',
    category: 'Routine',
    image: '/journal-skincare-volgorde.jpg',
    imageAlt: 'Een pompflacon, potje en klein flesje op een lichte rand',
    excerpt:
      'Een dun, hydraterend serum komt meestal na je reiniger en vóór je crème. Gebruik je overdag zonnebrand, breng die dan als laatste aan vóór je make-up.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order',
        label: 'American Academy of Dermatology over de volgorde van huidverzorging',
      },
      {
        url: 'https://health.clevelandclinic.org/proper-skin-care-product-order',
        label: 'Cleveland Clinic over de volgorde van huidverzorging',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',
        label: 'American Academy of Dermatology over zonnebrand aanbrengen',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Begin bij wat je afspoelt',
      },
      {
        type: 'p',
        content:
          'Een reiniger komt vóór de stappen die je op je gezicht laat zitten. Gebruik je make-up, dan kun je die eerst verwijderen. Dep je gezicht voorzichtig droog.',
      },
      {
        type: 'h2',
        content: 'Kijk naar de producten met een eigen instructie',
      },
      {
        type: 'p',
        content:
          'Een middel dat je arts heeft voorgeschreven of een product dat op een volledig droge huid hoort, heeft een eigen plek in je routine. Houd die aanwijzingen aan. Bij twijfel kun je je apotheker de andere verpakkingen laten zien.',
      },
      {
        type: 'h2',
        content: 'Van serum naar crème',
      },
      {
        type: 'p',
        content:
          'Gebruik je een hydraterend serum, breng het dan aan vóór je crème. Met een dun laagje kun je goed voelen of er nog product op je huid ligt. Geef het even tijd voordat je verdergaat.',
      },
      {
        type: 'p',
        content:
          'Schuift je crème er in kleine rolletjes af? Probeer eerst minder gel of gebruik de gel op een ander moment van de dag.',
      },
      {
        type: 'h2',
        content: 'De laatste stap voor make-up',
      },
      {
        type: 'p',
        content:
          'Breng je zonnebrand overdag als laatste verzorgingsproduct aan. Gebruik de hoeveelheid op het etiket. Daarna kun je make-up aanbrengen. In de avond kun je na je crème stoppen.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-volgorde-basis',
            q: 'Wat is de juiste volgorde van skincare in de ochtend en avond?',
            a: 'In de ochtend begin je met reinigen. Gebruik daarna eventueel serum, dan crème en tot slot zonnebrand. In de avond verwijder je eerst make-up en zonnebrand. Na het reinigen kun je een serum aanbrengen en eindig je met crème. Volg voor een behandeling het aparte voorschrift.',
            link: ['Bekijk de stappen voor beide momenten', '/journal/huidverzorging-routine-ochtend-avond'],
            source: ['American Academy of Dermatology over de volgorde', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
          },
          {
            id: 'vraag-volgorde-hydratatie',
            q: 'In welke volgorde gebruik ik een hydratatieset?',
            a: 'Begin met wat je afspoelt. Gebruik daarna eventueel je toner, verdeel een dun serum en breng je crème aan. Sluit overdag af met zonnebrand. Zit er een product met een afwijkende gebruiksaanwijzing in de set, volg dan die instructie.',
            link: ['Bekijk een voorbeeld voor de ochtend', '/journal/huidverzorging-routine-ochtend-avond#vraag-ochtend-hydratatie'],
            source: ['American Academy of Dermatology over de volgorde', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
          },
          {
            id: 'vraag-serum-gebruik',
            q: 'Hoe gebruik je een serum onder je crème?',
            a: 'Reinig je gezicht en volg voor de hoeveelheid de aanwijzing op de flacon. Verdeel een dun, waterig serum gelijkmatig. Breng je crème aan zodra het serum niet meer over je gezicht schuift. Voor een olieserum kan de volgorde anders zijn.',
            link: ['Bekijk wat de textuur uitmaakt', '/science'],
            source: ['American Academy of Dermatology over de volgorde', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
          },
          {
            id: 'vraag-toner-volgorde',
            q: 'Gebruik ik eerst een toner of een serum?',
            a: 'Bij een gewone hydraterende toner is de volgorde reinigen, toner, serum en crème. Een toner is optioneel. Bevat de toner een exfoliërend zuur, kijk dan eerst naar de aanwijzingen op de verpakking voordat je andere producten toevoegt.',
            link: ['Bekijk een voorbeeld van een ochtendroutine', '/routine/ochtend'],
            source: ['Cleveland Clinic over de volgorde van verzorging', 'https://health.clevelandclinic.org/proper-skin-care-product-order'],
          },
          {
            id: 'vraag-volgorde-acne',
            q: 'Welke volgorde houd ik aan bij skincare voor acne?',
            a: 'Begin met zacht reinigen. Volg voor een acnebehandeling het advies van je arts of apotheker over het moment van aanbrengen. Daarna passen meestal een crème en overdag zonnebrand. Vraag bij twijfel na hoe je een nieuw serum met je behandeling combineert.',
            link: ['Wat kun je doen als puistjes littekens achterlaten?', '/journal/acne-littekens-verminderen'],
            source: ['American Academy of Dermatology over de volgorde', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
          },
          {
            id: 'vraag-toner-nodig',
            q: 'Heb ik een toner nodig na het reinigen?',
            a: 'Nee. Gebruik je er een die je prettig vindt, volg dan het etiket. Veel toners komen na de reiniging.',
            link: ['Waar past een toner in mijn routine?', '/journal/skincare-routine-volgorde#vraag-toner-volgorde'],
            source: ['American Academy of Dermatology over een eenvoudige routine', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget'],
          },
          {
            id: 'vraag-twee-serums',
            q: 'Hoe gebruik ik twee serums in één routine?',
            a: 'Controleer voor beide de gebruiksaanwijzing. Je kunt ze ook verdelen over de ochtend en de avond.',
            link: ['Welke volgorde werkt met een olieserum?', '/journal/huidverzorging-routine-ochtend-avond#vraag-volgorde-avond'],
          },
        ],
      },
    ],
    seo: {
      title: 'Skincare volgorde van serum tot crème en SPF',
      description:
        'Eerst serum, crème of SPF? Zet je huidverzorging in de juiste volgorde en lees wat je kunt proberen als de laagjes onder je make-up gaan rollen.',
    },
  },
  {
    slug: 'collageen-stimuleren-huid',
    title: 'Kun je met crème de aanmaak van collageen stimuleren?',
    date: 'Juni 2026',
    dateISO: '2026-06-02',
    category: 'Ingrediënten',
    image: '/journal-collageen.jpg',
    imageAlt: 'Weerkaatsing van daglicht op een jukbeen',
    excerpt:
      'Een crème kan je huid soepel laten aanvoelen. Of je huid meer collageen aanmaakt, kun je in de spiegel niet zien. Daarvoor maakt het uit wat onderzoekers precies hebben gemeten.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://my.clevelandclinic.org/health/body/23089-collagen',
        label: 'Cleveland Clinic over de functie van collageen',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/healthier-looking-skin',
        label: 'American Academy of Dermatology over huidverzorging en zonbescherming',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
        label: 'American Academy of Dermatology over het gebruik van retinoïden',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Een eiwit dat structuur geeft',
      },
      {
        type: 'p',
        content:
          'Collageen is een van de eiwitten die stevigheid geven aan je huid en andere weefsels. Met de jaren verandert de aanmaak en de structuur ervan. Ook langdurige blootstelling aan de zon en roken spelen een rol.',
      },
      {
        type: 'h2',
        content: 'Wat merk je direct na het smeren?',
      },
      {
        type: 'p',
        content:
          'Als je een crème op een droog stukje huid aanbrengt, kan de huid al snel zachter aanvoelen en kunnen droogtelijntjes minder opvallen. Dat zie en voel je aan het oppervlak. Of de aanmaak van collageen verandert, kun je in de badkamerspiegel niet meten.',
      },
      {
        type: 'h2',
        content: 'Hoe lees je een claim op de verpakking?',
      },
      {
        type: 'p',
        content:
          'Kijk waar het onderzoek over ging. Is de hele crème getest of alleen een ingrediënt? Hebben deelnemers zelf aangegeven dat de huid steviger aanvoelde, of is er iets gemeten? En hoe lang duurde het onderzoek? De antwoorden kunnen sterk uiteenlopen.',
      },
      {
        type: 'h2',
        content: 'Waar kun je zelf beginnen?',
      },
      {
        type: 'p',
        content:
          'Je huid beschermen tegen uv-straling is een praktische eerste stap. Kies schaduw en beschermende kleding en gebruik zonbescherming. Wil je een retinoïde proberen voor fijne lijntjes, laat je dan adviseren als je huid snel geïrriteerd raakt.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-collageen-gezicht',
            q: 'Wat doet collageen voor je huid en hoe bescherm je het?',
            a: 'Collageen geeft structuur aan je huid. Zonlicht draagt bij aan vroegtijdige huidveroudering. Kies voor schaduw, bedekkende kleding en zonnebrand op onbedekte huid. Of een crème de aanmaak van collageen stimuleert, kun je alleen beoordelen met onderzoek naar die formule.',
            link: ['Zo past zonnebrand in je routine', '/journal/zonnebescherming-skincare-routine'],
            source: ['American Academy of Dermatology over huidveroudering', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/reduce-premature-aging-skin'],
          },
          {
            id: 'vraag-collageen-aanmaak',
            q: 'Kan ik de aanmaak van collageen in mijn gezicht stimuleren?',
            a: 'Sommige retinoïden kunnen de collageenaanmaak beïnvloeden. Of zo’n product bij je past, hangt onder andere af van je huid en de formule. Vraag bij een gevoelige of droge huid eerst advies. Gebruik geen retinoïden tijdens de zwangerschap.',
            link: ['Waar let je op voordat je met retinol begint?', '/journal/retinol-beginners-gids'],
            source: ['American Academy of Dermatology over retinoïden', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'],
          },
        ],
      },
    ],
    seo: {
      title: 'Kun je met crème de aanmaak van collageen stimuleren?',
      description:
        'Je huid voelt na het smeren gladder aan. Wat zegt dat over collageen? Zo beoordeel je de onderbouwing van een claim op een crème.',
    },
  },
  {
    slug: 'niacinamide-gevoelige-huid',
    title: 'Niacinamide proberen bij een gevoelige huid',
    date: 'Juni 2026',
    dateISO: '2026-06-03',
    category: 'Huidverzorging',
    image: '/journal-niacinamide-gevoelige-huid.jpg',
    imageAlt: 'Bruin pipetflesje tussen plooien van een beige doek',
    excerpt:
      'Pak eerst de crème die je al goed verdraagt. Staat er Niacinamide tussen de ingrediënten? Dan gebruik je deze vorm van vitamine B3 misschien al langer dan je denkt.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://health.clevelandclinic.org/niacinamide',
        label: 'Cleveland Clinic over niacinamide',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products',
        label: 'American Academy of Dermatology over het uitproberen van nieuwe verzorging',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Wat zit er nog meer in de flacon?',
      },
      {
        type: 'p',
        content:
          'Niacinamide is een vorm van vitamine B3 die onder meer wordt gebruikt om de huidbarrière te ondersteunen. Twee producten met niacinamide kunnen heel anders aanvoelen door de overige bestanddelen.',
      },
      {
        type: 'p',
        content:
          'Leg bij het kiezen de hele ingrediëntenlijst naast die van een product dat je goed verdraagt. Weet je dat je op een specifieke stof reageert, let dan in het bijzonder op die naam.',
      },
      {
        type: 'h2',
        content: 'Klein beginnen',
      },
      {
        type: 'p',
        content:
          'De American Academy of Dermatology beschrijft hoe je een nieuw verzorgingsproduct eerst op een klein stukje huid kunt uitproberen. Kies bijvoorbeeld een plek aan de binnenkant van je arm en volg de gebruiksaanwijzing. Houd de plek zeven tot tien dagen in de gaten.',
      },
      {
        type: 'p',
        content:
          'Zo’n proef thuis kan niet alle reacties voorspellen. Bij een bekende allergie of een eerdere heftige reactie kun je beter eerst je arts raadplegen.',
      },
      {
        type: 'h2',
        content: 'Wat als je al een crème gebruikt?',
      },
      {
        type: 'p',
        content:
          'Staat Niacinamide al op het etiket van je vertrouwde crème, dan hoef je voor dit ingrediënt geen tweede flesje aan te schaffen. Wil je toch wisselen, verander één stap tegelijk. Dan weet je beter welk product je prettig vindt.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-niacinamide-dubbel',
            q: 'Heb ik een serum nodig als er al niacinamide in mijn crème zit?',
            a: 'Als je crème prettig aanvoelt en je tevreden bent met je routine, kun je het daarbij laten. Kijk eerst of je hetzelfde ingrediënt ook in je toner of andere producten tegenkomt. Zo weet je wat je al gebruikt voordat je een nieuw serum probeert.',
            link: ['Lees de namen op je etiket', '/ingredients#etiketcheck'],
          },
          {
            id: 'vraag-niacinamide-reactie',
            q: 'Kan een serum met niacinamide ook bijwerkingen geven?',
            a: 'Een serum kan roodheid of jeuk geven. Aan de reactie alleen kun je niet zien welk bestanddeel de oorzaak is. Spoel het product voorzichtig af en gebruik het niet opnieuw als je huid reageert. Neem bij een hevige of aanhoudende reactie contact op met een arts.',
            link: ['Hoe houd je de rest van je routine eenvoudig?', '/journal/waarom-minder-beter-werkt#vraag-korte-routine'],
            source: ['American Academy of Dermatology over reacties op verzorging', 'https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products'],
          },
          {
            id: 'vraag-niacinamide-frequentie',
            q: 'Hoe vaak gebruik je een serum met niacinamide?',
            a: 'Kijk eerst op je flacon. Veel formules kun je een of twee keer per dag gebruiken. Begin rustig als je huid snel reageert. Gebruik je al een crème met niacinamide, dan kan die stap op zichzelf genoeg zijn.',
            link: ['Controleer de ingrediënten van je eigen producten', '/ingredients#etiketcheck'],
            source: ['Cleveland Clinic over niacinamide', 'https://health.clevelandclinic.org/niacinamide'],
          },
          {
            id: 'vraag-niacinamide-percentage',
            q: 'Is een hoger percentage niacinamide altijd beter?',
            a: 'Het percentage alleen voorspelt niet hoe je huid erop reageert. Kijk ook naar de andere bestanddelen en de gebruiksaanwijzing.',
            link: ['Hoe vaak gebruik ik niacinamide?', '/journal/niacinamide-gevoelige-huid#vraag-niacinamide-frequentie'],
          },
          {
            id: 'vraag-nieuw-product-irritatie',
            q: 'Wat moet ik doen als een nieuw product irriteert?',
            a: 'Spoel het product voorzichtig af en gebruik het niet opnieuw. Neem bij een hevige of aanhoudende reactie contact op met je huisarts.',
            link: ['Hoe herken ik een reactie op niacinamide?', '/journal/niacinamide-gevoelige-huid#vraag-niacinamide-reactie'],
            source: ['American Academy of Dermatology over een huidreactie', 'https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products'],
          },
        ],
      },
    ],
    seo: {
      title: 'Hoe probeer je niacinamide bij een gevoelige huid?',
      description:
        'Reageert je huid snel op nieuwe producten? Controleer je huidige crème op niacinamide en lees hoe je voorzichtig een nieuwe formule probeert.',
    },
  },
  {
    slug: 'bakuchiol-zwangerschap',
    title: 'Kun je bakuchiol gebruiken als je zwanger bent?',
    date: 'Juni 2026',
    dateISO: '2026-06-04',
    category: 'Ingrediënten',
    image: '/journal-bakuchiol-zwangerschap.jpg',
    imageAlt: 'Amberkleurig pipetflesje naast droogbloemen',
    excerpt:
      'Er is te weinig onderzoek om te zeggen dat bakuchiol veilig is tijdens de zwangerschap. Bespreek de ingrediënten van je product met je arts, verloskundige of apotheker.',
    updatedISO: '2026-12-22',
    readTime: '3 min',
    sources: [
      {
        url: 'https://www.mdpi.com/2077-0383/15/23/9573',
        label: 'Journal of Clinical Medicine over niacinamide en hyaluronzuur tijdens de zwangerschap, paragrafen 5.2.1 en 5.2.2',
      },
      {
        url: 'https://health.clevelandclinic.org/bakuchiol',
        label: 'Cleveland Clinic over bakuchiol',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care',
        label: 'American Academy of Dermatology over zwangerschap en huidverzorging',
      },
      {
        url: 'https://pubmed.ncbi.nlm.nih.gov/29947134/',
        label: 'Dhaliwal en collega’s over bakuchiol en retinol, British Journal of Dermatology',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Waarom wordt bakuchiol vaak genoemd?',
      },
      {
        type: 'p',
        content:
          'Retinoïden, waaronder retinol in cosmetica, worden tijdens de zwangerschap afgeraden. In zoekresultaten over alternatieven kom je al snel bakuchiol tegen. Het is een stof van plantaardige oorsprong die ook wordt gebruikt in producten voor fijne lijntjes.',
      },
      {
        type: 'h2',
        content: 'Wat weten we over de veiligheid?',
      },
      {
        type: 'p',
        content:
          'Er is nog onvoldoende onderzoek naar de veiligheid van bakuchiol tijdens de zwangerschap. Woorden als “plantaardig” en “natuurlijk” op de voorkant van de verpakking beantwoorden die vraag niet.',
      },
      {
        type: 'p',
        content:
          'Een veel aangehaald onderzoek vergelijkt het effect van twee crèmes op onder meer lijntjes en pigmentatie. In dat onderzoek werd de veiligheid van bakuchiol tijdens een zwangerschap niet vastgesteld.',
      },
      {
        type: 'h2',
        content: 'Je eigen producten bespreken',
      },
      {
        type: 'p',
        content:
          'Maak een foto van de voor- en achterkant van de flacons die je gebruikt. Neem ook eventuele huidmedicatie mee in het overzicht. Vraag je verloskundige, arts of apotheker welke producten je kunt blijven gebruiken.',
      },
      {
        type: 'p',
        content:
          'Wacht met een nieuw bakuchiolproduct tot je dit hebt besproken. Heb je al iets gebruikt waar je nu vragen over hebt? Houd de productnaam en de periode waarin je het gebruikte bij de hand als je om advies vraagt.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-zwangerschap-niacinamide',
            q: 'Kan ik een serum met niacinamide gebruiken als ik zwanger ben?',
            a: 'Onderzoekers schatten het risico van niacinamide in huidverzorging tijdens de zwangerschap laag in. Specifiek onderzoek bij zwangeren ontbreekt. Een serum kan ook retinol bevatten. Vermijd producten met retinol tijdens de zwangerschap en bespreek bij twijfel de volledige ingrediëntenlijst met je verloskundige, arts of apotheker.',
            link: ['Waarom wordt retinol afgeraden?', '#vraag-zwangerschap-retinol'],
            source: ['Journal of Clinical Medicine over niacinamide, paragraaf 5.2.1', 'https://www.mdpi.com/2077-0383/15/23/9573'],
          },
          {
            id: 'vraag-zwangerschap-gevoelig',
            q: 'Welke milde verzorging kan ik bespreken tijdens de zwangerschap?',
            a: 'Neem de etiketten van je milde reiniger, parfumvrije crème en zonbescherming mee naar je verloskundige, apotheker of arts. Vermijd retinoïden tijdens de zwangerschap. Ook voor een plantaardig alternatief zoals bakuchiol is het verstandig om de volledige formule te laten controleren.',
            link: ['Zo maak je je routine korter', '/journal/waarom-minder-beter-werkt'],
            source: ['American Academy of Dermatology over zwangerschap', 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care'],
          },
          {
            id: 'vraag-zwangerschap-etiket',
            q: 'Welke namen controleer ik op mijn producten?',
            a: 'Kijk ook op je nachtcrème en oogverzorging naar namen als Retinol en Retinal. Laat bij twijfel de hele ingrediëntenlijst beoordelen. Alleen de woorden mild, natuurlijk of retinolalternatief op de voorkant geven onvoldoende informatie.',
            link: ['Lees wat bakuchiol is', '/journal/wat-is-bakuchiol'],
            source: ['American Academy of Dermatology over zwangerschap', 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care'],
          },
          {
            id: 'vraag-zwangerschap-retinol',
            q: 'Waarom vermijd je retinol tijdens de zwangerschap?',
            a: 'Retinol hoort bij de retinoïden. Dermatologen adviseren uit voorzorg ook cosmetica met retinol tijdens de zwangerschap te vermijden. Bespreek je eigen producten met je verloskundige, apotheker of arts, ook als je er al een hebt gebruikt.',
            link: ['Zo lees je een ingrediëntenlijst', '/ingredients#etiketcheck'],
            source: ['American Academy of Dermatology over zwangerschap', 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care'],
          },
          {
            id: 'vraag-zwangerschap-hyaluronzuur',
            q: 'Kan ik hyaluronzuur op mijn huid gebruiken tijdens de zwangerschap?',
            a: 'Bij een crème of serum met hyaluronzuur op een intacte huid verwachten onderzoekers dat er nauwelijks hyaluronzuur in de bloedbaan terechtkomt. Specifiek onderzoek bij zwangeren ontbreekt. Laat bij twijfel ook de overige ingrediënten controleren. Deze uitleg geldt alleen voor producten die je op je huid smeert.',
            link: ['Welke namen controleer ik op mijn etiket?', '#vraag-zwangerschap-etiket'],
            source: ['Journal of Clinical Medicine over hyaluronzuur, paragraaf 5.2.2', 'https://www.mdpi.com/2077-0383/15/23/9573'],
          },
        ],
      },
    ],
    seo: {
      title: 'Is bakuchiol veilig tijdens de zwangerschap?',
      description:
        'Er is weinig onderzoek naar bakuchiol tijdens de zwangerschap. Lees welke vragen je over je eigen product kunt bespreken met je zorgverlener.',
    },
  },
  {
    slug: 'wat-is-bakuchiol',
    title: 'Wat is bakuchiol en hoe kies je een serum?',
    date: 'Juni 2026',
    dateISO: '2026-06-05',
    category: 'Ingrediënten',
    image: '/journal-wat-is-bakuchiol.jpg',
    imageAlt: 'Crème en goudkleurige vloeistof naast rode bessen en blaadjes',
    excerpt:
      'Bakuchiol is een plantaardig ingrediënt. Zoek op het etiket naar het woord Bakuchiol. De aanduiding ‘retinolalternatief’ alleen zegt te weinig, want die kan ook verwijzen naar Bidens pilosa.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://health.clevelandclinic.org/bakuchiol',
        label: 'Cleveland Clinic over bakuchiol',
      },
      {
        url: 'https://pubmed.ncbi.nlm.nih.gov/29947134/',
        label: 'Dhaliwal en collega’s over bakuchiol en retinol, British Journal of Dermatology',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Een ingrediënt uit een plant',
      },
      {
        type: 'p',
        content:
          'Bakuchiol wordt gewonnen uit de babchi-plant. Je vindt het in onder meer serums en gezichtscrèmes. De naam die je in de ingrediëntenlijst zoekt, is Bakuchiol. Een olie of extract van een plant kan een andere samenstelling hebben dan een afzonderlijke stof uit die plant.',
      },
      {
        type: 'h2',
        content: 'Waarom de vergelijking met retinol?',
      },
      {
        type: 'p',
        content:
          'Sommige onderzoeken naar bakuchiol richten zich op dezelfde zichtbare huidkenmerken als studies naar retinol, waaronder fijne lijntjes. Eén studie vergeleek twee crèmes gedurende twaalf weken. De onderzoekers rapporteerden veranderingen in lijntjes en pigmentatie in beide groepen.',
      },
      {
        type: 'p',
        content:
          'Of je hetzelfde merkt bij een product uit de winkel hangt af van de geteste samenstelling, het gebruik en je huid. Een onderzoek met twee crèmes rechtvaardigt geen belofte voor elk product waarop bakuchiol staat.',
      },
      {
        type: 'h2',
        content: 'Een formule kiezen',
      },
      {
        type: 'p',
        content:
          'Bepaal eerst of je een crème of een serum wilt. Bekijk daarna het etiket. Staan er geurstoffen of andere stoffen op die je liever vermijdt? Ook een product met een plantaardig ingrediënt kan irriteren.',
      },
      {
        type: 'h2',
        content: 'Zwangerschap',
      },
      {
        type: 'p',
        content:
          'Er is te weinig informatie om bakuchiol tijdens de zwangerschap zonder voorbehoud aan te raden. Bespreek je producten met je verloskundige, arts of apotheker.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-bakuchiol-werking',
            q: 'Wat is bakuchiol en hoe werkt het op de huid?',
            a: 'Bakuchiol is een plantaardig ingrediënt dat onder meer is onderzocht in crèmes voor fijne lijntjes en pigmentvlekken. In een klein onderzoek veranderden beide na twaalf weken smeren. Hoeveel je van een bepaald serum merkt, kun je daaruit niet voorspellen.',
            link: ['Lees welke twee crèmes zijn onderzocht', '/journal/bakuchiol-vs-retinol#vraag-bakuchiol-rimpels'],
            source: ['Onderzoek van Dhaliwal en collega’s', 'https://pubmed.ncbi.nlm.nih.gov/29947134/'],
          },
          {
            id: 'vraag-bakuchiol-etiket',
            q: 'Hoe herken ik bakuchiol in een serum of olie?',
            a: 'Zoek naar het woord Bakuchiol tussen de ingrediënten. Een plantennaam of de aanduiding retinolalternatief op de voorkant kan ook naar een ander ingrediënt verwijzen. Controleer daarom de ingrediëntenlijst van het precieze product.',
            link: ['Wat laat onderzoek naar bakuchiol zien?', '/journal/bakuchiol-vs-retinol#vraag-bakuchiol-rimpels'],
          },
          {
            id: 'vraag-bakuchiol-serum-gebruik',
            q: 'Gebruik je een bakuchiolserum vóór of na je crème?',
            a: 'Kijk eerst of je een olie of een dun, waterig serum hebt. Bij het MAUYI-olieserum met bakuchiol gebruik je drie tot vier druppels als laatste stap in de avond, dus na een eventuele crème. Volg voor andere formules de aanwijzingen op de verpakking.',
            link: ['Hoe verschilt het olieserum van een serum op waterbasis?', '/products/olieserum-retinol-alternatief#vraag-hoe-verschilt-dit-van-een-serum-op-waterbasis'],
          },
          {
            id: 'vraag-bakuchiol-vitamine-a',
            q: 'Is bakuchiol hetzelfde als vitamine A?',
            a: 'Nee. Bakuchiol is een andere stof. Retinol is een vorm van vitamine A.',
            link: ['Wat is het verschil tussen bakuchiol en retinol?', '/journal/bakuchiol-vs-retinol#vraag-bakuchiol-retinol-verschil'],
            source: ['Cleveland Clinic over bakuchiol', 'https://health.clevelandclinic.org/bakuchiol'],
          },
        ],
      },
    ],
    seo: {
      title: 'Bakuchiol serum: wat is het en wanneer gebruik je het?',
      description:
        'Zo herken je bakuchiol op het etiket, zie je het verschil met Bidens pilosa en bepaal je of je het serum vóór of na je crème aanbrengt.',
    },
  },
  {
    slug: 'acne-littekens-verminderen',
    title: 'Kunnen acnelittekens verdwijnen? Vlekjes en putjes',
    date: 'Juni 2026',
    dateISO: '2026-06-02',
    category: 'Huidverzorging',
    image: '/journal-acne-littekens.jpg',
    imageAlt: 'Wang, neus en lippen in zijaanzicht',
    excerpt:
      'Acnelittekens verdwijnen zelden helemaal vanzelf. Voel je een putje of verdikking, dan kan die zichtbaar blijven. Is de huid glad en zie je alleen een kleurverschil? Zo’n vlekje vervaagt vaak vanzelf.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://www.aad.org/public/diseases/acne/derm-treat/scars/symptoms',
        label: 'American Academy of Dermatology over littekens na acne',
      },
      {
        url: 'https://www.thuisarts.nl/acne/ik-heb-puistjes-acne-wat-kan-ik-doen',
        label: 'Thuisarts over puistjes en acne',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots',
        label: 'American Academy of Dermatology over donkere vlekken',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'Kijk naar het oppervlak',
      },
      {
        type: 'p',
        content:
          'Na een ontsteking kan de huid op die plek donkerder, lichter of roder zijn. Als het oppervlak vlak is gebleven, kan het om een kleurverschil gaan dat met de tijd vervaagt. Dat kan maanden duren.',
      },
      {
        type: 'h2',
        content: 'Een verandering in het reliëf',
      },
      {
        type: 'p',
        content:
          'Een putje, een golvend oppervlak of juist een verdikt plekje kan passen bij een litteken. Je kunt ook verschillende soorten plekjes tegelijk hebben. Een arts kan beoordelen wat je ziet en welke mogelijkheden er zijn.',
      },
      {
        type: 'p',
        content:
          'Wil je acnelittekens verminderen? Een dermatoloog kijkt onder meer naar de diepte en de vorm van de littekens. Een behandeling die een ondiep putje minder zichtbaar maakt, kan voor een verdikt litteken ongeschikt zijn.',
      },
      {
        type: 'h2',
        content: 'Wat kun je zelf doen?',
      },
      {
        type: 'p',
        content:
          'Laat puistjes met rust en vermijd hard scrubben. Bescherm je huid tegen de zon. Krijg je nog steeds ontstoken puistjes en ontstaan er littekens? Maak dan een afspraak met de huisarts. Door de acne te behandelen kun je de kans op nieuwe littekens verkleinen.',
      },
      {
        type: 'h2',
        content: 'Wanneer naar de huisarts?',
      },
      {
        type: 'p',
        content:
          'Bespreek het met je huisarts als je nieuwe littekens krijgt, je veel last hebt van acne of je je zorgen maakt over achtergebleven plekken. Ook als je je erg onzeker voelt over je huid kun je dit bespreken.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-littekens-verdwijnen',
            q: 'Gaan acnelittekens vanzelf weg?',
            a: 'Een litteken kan na verloop van tijd minder opvallen, maar verdwijnt zelden helemaal vanzelf. Een gladde, donkere vlek na een puistje is vaak een verkleuring. Die kan wel wegtrekken.',
            link: ['Hoe lang blijft een donkere vlek zichtbaar?', '/journal/pigmentvlekken-verminderen-serum#vraag-duur-donkere-vlek'],
            source: ['American Academy of Dermatology over acnelittekens', 'https://www.aad.org/public/diseases/acne/derm-treat/scars'],
          },
          {
            id: 'vraag-littekens-puistjes',
            q: 'Wat kan ik zelf doen tegen littekens van puistjes?',
            a: 'Knijp actieve puistjes niet uit en vermijd hard scrubben. Bescherm verkleurde huid tegen de zon. Ontstaan er putjes of verdikkingen, of blijven er nieuwe littekens bijkomen, bespreek dan je acne met de huisarts. Je kunt dan ook bespreken hoe je nieuwe littekens helpt voorkomen.',
            link: ['Zo verzorg je een vlakke verkleuring', '/journal/pigmentvlekken-verminderen-serum'],
            source: ['Thuisarts over acne', 'https://www.thuisarts.nl/acne/ik-heb-puistjes-acne-wat-kan-ik-doen'],
          },
          {
            id: 'vraag-restacne',
            q: 'Wat is restacne en waarom blijft er een rode vlek na een puistje?',
            a: 'Het puistje kan al weg zijn terwijl je nog een vlak roze, rood of bruin plekje ziet. Mensen noemen dit ook wel restacne. Zo’n verkleuring kan langzaam vervagen. Kijk in daglicht of je ook een putje of verdikking ziet. Blijft de plek je zorgen geven, verandert die of komen er littekens bij? Laat je huisarts meekijken.',
            link: ['Lees over vlakke plekjes na een puistje', '/journal/pigmentvlekken-verminderen-serum'],
            source: ['American Academy of Dermatology over acnelittekens', 'https://www.aad.org/public/diseases/acne/derm-treat/scars/symptoms'],
          },
          {
            id: 'vraag-creme-acnelittekens',
            q: 'Kan een crème of serum putjes na acne opvullen?',
            a: 'Van een gewone vochtinbrengende crème of een hydraterend serum mag je geen blijvende opvulling van een putje verwachten. Bespreek met een dermatoloog welke behandeling bij het type litteken past en hoeveel verbetering haalbaar is.',
            source: ['American Academy of Dermatology over behandeling van acnelittekens', 'https://www.aad.org/public/diseases/acne/derm-treat/scars/treatment'],
          },
        ],
      },
    ],
    seo: {
      title: 'Kunnen acnelittekens verdwijnen? Wat je zelf kunt doen',
      description:
        'Wat helpt bij littekens van puistjes? Herken het verschil tussen een vlak vlekje en een putje, lees wat je zelf kunt doen en wanneer je naar de huisarts gaat.',
    },
  },
  {
    slug: 'zonnebescherming-skincare-routine',
    title: 'Zonnebrand voor of na je dagcrème?',
    date: 'Juni 2026',
    dateISO: '2026-06-15',
    category: 'Routine',
    image: '/journal-barrier.jpg',
    imageAlt: 'Vingertop bij een toefje witte crème op de huid',
    excerpt:
      'Gebruik een aparte zonnebrand na je dagcrème. Breng je make-up daarna aan, zodat je de zonnebrand als een gelijkmatige laag kunt verdelen.',
    updatedISO: '2026-12-22',
    readTime: '2 min',
    sources: [
      {
        url: 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',
        label: 'American Academy of Dermatology over zonnebrand aanbrengen',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order',
        label: 'American Academy of Dermatology over de volgorde van huidverzorging',
      },
    ],
    body: [
      {
        type: 'h2',
        content: 'De volgorde in de ochtend',
      },
      {
        type: 'p',
        content:
          'Reinig je gezicht en breng de verzorging aan die je graag gebruikt. Als je een hydraterende gel gebruikt, komt die doorgaans vóór je crème. Breng je zonnebrand daarna als aparte laag aan.',
      },
      {
        type: 'p',
        content:
          'Meng een serum of foundation niet door de zonnebrand. Met een afzonderlijke laag kun je de aanbevolen hoeveelheid beter over je gezicht verdelen. Gebruik daarna eventueel make-up.',
      },
      {
        type: 'h2',
        content: 'Wat zoek je op de tube?',
      },
      {
        type: 'p',
        content:
          'De American Academy of Dermatology adviseert een breedspectrumzonnebrand met minimaal SPF 30 die ook waterbestendig is. Breedspectrum betekent dat het product beschermt tegen zowel UVA als UVB. Gebruik de hoeveelheid die op de verpakking staat.',
      },
      {
        type: 'h2',
        content: 'Denk ook aan de randen',
      },
      {
        type: 'p',
        content:
          'Bij je haargrens, op je oren en aan de zijkant van je hals sla je gemakkelijk een stukje over. Neem ook andere onbedekte huid mee. Zoek schaduw en draag waar mogelijk beschermende kleding.',
      },
      {
        type: 'h2',
        content: 'Als je langer buiten bent',
      },
      {
        type: 'p',
        content:
          'Breng buiten minstens elke twee uur opnieuw zonnebrand aan en direct na zwemmen of zweten. Neem je tube mee in je tas, ook als je alleen voor de ochtend van huis dacht te gaan.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-zon-routine',
            q: 'Hoe bescherm ik mijn huid tegen de zon in mijn ochtendroutine?',
            a: 'Breng je verzorging aan en verdeel daarna een breedspectrumzonnebrand met minimaal SPF 30 over de onbedekte huid. Vergeet oren en hals niet. Herhaal buiten om de twee uur en na zwemmen of zweten. Zoek ook schaduw op en draag beschermende kleding.',
            link: ['Bekijk de volgorde met make-up', '/journal/skincare-routine-volgorde'],
            source: ['American Academy of Dermatology over zonbescherming', 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen'],
          },
          {
            id: 'vraag-spf-volgorde',
            q: 'Komt SPF voor of na dagcrème en make-up?',
            a: 'Breng je dagcrème aan, dan je zonnebrand en tot slot je make-up. Verdeel de zonnebrand als een eigen laag over je gezicht, oren en hals. Geef die laag even de tijd voordat je foundation aanbrengt.',
            link: ['Kies een tint voor over je zonbescherming', '/routine/tint-kiezen'],
            source: ['American Academy of Dermatology over de volgorde', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
          },
          {
            id: 'vraag-zonnebrand-rolletjes',
            q: 'Wat kan ik doen als mijn zonnebrand over mijn serum gaat rollen?',
            a: 'Probeer wat minder gel of gebruik je serum in de avond. Bespaar niet op de hoeveelheid zonnebrand.',
            link: ['Zo controleer je de lagen onder je make-up', '/hyaluronzuur-serum/onder-make-up#vraag-serum-rolletjes'],
          },
        ],
      },
    ],
    seo: {
      title: 'SPF voor of na dagcrème? De volgorde met make-up',
      description:
        'Breng zonnebrand na je dagcrème en voor je make-up aan. Lees welke plekken je gemakkelijk overslaat en wanneer je opnieuw smeert.',
    },
  },
  {
    slug: 'droge-huid-routine-verzorging',
    title: 'Welke skincare past bij een droge huid?',
    date: 'Juni 2026',
    dateISO: '2026-06-16',
    category: 'Routine',
    image: '/journal-droge-huid.jpg',
    imageAlt: 'Een veeg witte crème op de huid',
    excerpt:
      'Begin met een parfumvrije crème die je na het wassen aanbrengt. Gebruik overdag ook zonnebrand. Voelt je crème prettig op beide momenten, dan kun je ’s avonds dezelfde gebruiken.',
    updatedISO: '2026-12-22',
    readTime: '3 min',
    sources: [
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/selecting-anti-aging-products',
        label: 'American Academy of Dermatology over fijne lijntjes, hydrateren en zonbescherming',
      },
      {
        url: 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin',
        label: 'American Academy of Dermatology over een droge huid en parfumvrije verzorging',
      },
      {
        url: 'https://www.thuisarts.nl/droge-huid/ik-heb-droge-huid',
        label: 'Thuisarts over de verzorging van een droge huid',
      },
      {
        url: 'https://health.clevelandclinic.org/how-to-choose-the-best-moisturizer-for-your-dry-skin',
        label: 'Cleveland Clinic over vochtbinders en gezichtscrèmes',
      },
      {
        url: 'https://my.clevelandclinic.org/health/treatments/23305-emollients',
        label: 'Cleveland Clinic over verzachtende huidverzorging',
      },
    ],
    body: [
      {
        type: 'h2',
        anchor: 'dagroutine',
        content: 'Een routine voor ochtend en avond',
      },
      {
        type: 'h3',
        content: 'Ochtend',
      },
      {
        type: 'ol',
        content: [
          'Was je gezicht kort met lauw water en dep het voorzichtig droog.',
          'Breng een parfumvrije crème aan terwijl je huid nog een beetje vochtig is.',
          'Gebruik vóór je naar buiten gaat een breedspectrumzonnebrand met minimaal SPF 30. Make-up komt daarna.',
        ],
      },
      {
        type: 'h3',
        content: 'Avond',
      },
      {
        type: 'ol',
        content: [
          'Verwijder make-up en zonnebrand met een milde reiniger. Spoel af met lauw water.',
          'Breng opnieuw crème aan. Trekken vooral je wangen? Verdeel daar iets meer dan op je voorhoofd.',
        ],
      },
      {
        type: 'h2',
        content: 'Wat als je ook fijne lijntjes ziet?',
      },
      {
        type: 'p',
        content: 'Begin met de dagelijkse crème en zonbescherming. Een hydraterende crème kan fijne droogtelijntjes tijdelijk minder zichtbaar maken. Geef de routine een paar weken voordat je beslist of je nog een serum wilt toevoegen.',
      },
      {
        type: 'h2',
        anchor: 'cremekeuze',
        content: 'Eén crème of twee?',
      },
      {
        type: 'p',
        content: 'Een aparte nachtcrème is optioneel. Vind je een volle crème fijn op je wangen maar te zwaar onder je make-up? Bewaar die dan voor de avond en kies overdag een lichtere textuur.',
      },
      {
        type: 'h2',
        content: 'Na het douchen',
      },
      {
        type: 'p',
        content: 'Lang en heet douchen kan je huid verder uitdrogen. Dep je huid droog en smeer direct daarna. Thuisarts adviseert bij een droge huid regelmatig een basiszalf te gebruiken. Vraag je apotheek welke zalf past als je gewone bodylotion onvoldoende helpt.',
      },
      {
        type: 'h2',
        content: 'Lees het etiket van je crème',
      },
      {
        type: 'p',
        content: 'Glycerine staat op het etiket als Glycerin en helpt water vast te houden. Een crème voelt vaak voller dan een lotion. Wil je parfum vermijden, kijk dan ook naar de woorden Parfum en Fragrance.',
      },
      {
        type: 'h2',
        content: 'Heb je een serum nodig?',
      },
      {
        type: 'p',
        content:
          'Bevalt je crème, dan kun je het daarbij laten. Voeg je een dun hydraterend serum toe, breng het dan vóór je crème aan.',
      },
      {
        type: 'h2',
        content: 'Wanneer je beter advies vraagt',
      },
      {
        type: 'p',
        content:
          'Wordt je huid steeds droger, heb je veel jeuk of ontstaan er pijnlijke scheurtjes? Vraag je huisarts om advies.',
      },
      {
        type: 'faq',
        content: [
          {
            id: 'vraag-routine-droog',
            q: 'Wat is een goede dagelijkse routine voor een droge, gevoelige huid?',
            a: 'Was kort met lauw water en breng een parfumvrije crème aan als je huid nog licht vochtig is. Gebruik overdag ook zonbescherming. Verwijder ’s avonds zonnebrand en make-up met een milde reiniger en smeer opnieuw crème.',
            link: ['Vergelijk crèmes op textuur en parfum', '/shop/gezicht/gezichtscremes#vergelijken'],
            source: ['American Academy of Dermatology over een droge huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
          {
            id: 'vraag-moisturizer',
            q: 'Wat is een moisturizer en wanneer gebruik je die?',
            a: 'Moisturizer is de Engelse naam voor hydraterende verzorging, bijvoorbeeld een gezichtscrème. Breng die aan na het reinigen en eventueel je serum. Overdag komt je zonnebrand erna. Je kunt vaak dezelfde crème ’s avonds nog eens gebruiken.',
            link: ['Hoe kies je een lichte of volle crème?', '/routine/creme-kiezen'],
            source: ['American Academy of Dermatology over de volgorde', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
          },
          {
            id: 'vraag-droog-veroudering',
            q: 'Hoe verzorg ik een droge huid met fijne lijntjes?',
            a: 'Begin met dagelijks hydrateren en je huid tegen de zon beschermen. Een crème kan droge lijntjes tijdelijk minder laten opvallen. Blijft je huid schilferen of rood, laat dan eerst beoordelen waardoor dat komt voordat je met retinol begint.',
            link: ['Wat kun je van een crème verwachten?', '/journal/collageen-stimuleren-huid'],
            source: ['American Academy of Dermatology over huidveroudering', 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/reduce-premature-aging-skin'],
          },
          {
            id: 'vraag-body-droog',
            q: 'Welke bodyverzorging past bij een heel droge huid?',
            a: 'Een volle crème of zalf houdt vaak meer vocht vast dan een dunne lotion. Breng die kort na het douchen aan en herhaal op droge plekken. Kies bij een gevoelige huid bij voorkeur parfumvrij. Ook een natuurlijke olie kan geurstoffen bevatten.',
            link: ['Zo voorkom je een trekkerig gevoel na het douchen', '/journal/huidbarriere-herstellen#vraag-barriere-douche'],
            source: ['American Academy of Dermatology over een droge huid', 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
          },
          {
            id: 'vraag-droge-huid-zomer',
            q: 'Kan ik ook in de zomer een droge huid hebben?',
            a: 'Ja. De lucht in huis, je manier van wassen en je verzorgingsproducten spelen ook een rol.',
            link: ['Kies een textuur voor je droge huid', '/journal/droge-huid-routine-verzorging#vraag-moisturizer'],
            source: ['Thuisarts over oorzaken van een droge huid', 'https://www.thuisarts.nl/droge-huid/ik-heb-droge-huid'],
          },
          {
            id: 'vraag-droge-huid-parfum',
            q: 'Is een crème met een fijne geur geschikt?',
            a: 'Bij een droge, snel reagerende huid is een parfumvrije crème een praktisch uitgangspunt. Kijk ook naar de ingrediënten die je al goed verdraagt.',
            link: ['Zo lees je het etiket van een parfumvrije crème', '/journal/parfumvrij-of-geurloos'],
          },
        ],
      },
    ],
    seo: {
      title: 'Skincare voor een droge huid: ochtend- en avondroutine',
      description:
        'Bekijk de stappen voor ochtend en avond, vergelijk drie crèmes zonder parfum en lees wat je kunt doen bij droogtelijntjes.',
    },
  },
  ...shoppingGuides,
]

export function journalQuestions(body: Section[]) {
  return body.filter((section) => section.type === 'faq')
    .flatMap((section) => section.content as FaqItem[])
    .flatMap(({ q, id }) => id ? [{ q, id }] : [])
}

export function getAllPosts(): JournalPost[] {
  return POSTS
}

export function getPost(slug: string): JournalPost | undefined {
  return POSTS.find((p) => p.slug === slug)
}

export function getFeaturedPost(): JournalPost {
  return POSTS.find((p) => p.featured) ?? POSTS[0]
}
