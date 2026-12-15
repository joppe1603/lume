export type SeoSection = { h: string; p: string[] }
export type SeoFaq = { q: string; a: string }
export type SeoGuide = {
  slug: string
  title: string
  accent: string
  metaTitle: string
  description: string
  answer: string
  image: string
  source: [label: string, url: string]
  sections: SeoSection[]
  faq: SeoFaq[]
}

export const HUB_URL = '/hyaluronzuur-serum'

export const guides: SeoGuide[] = [
  {
    slug: 'ochtend-of-avond',
    title: 'Hyaluronzuur in de ochtend',
    accent: 'of de avond?',
    metaTitle: 'Wanneer gebruik je een serum met hyaluronzuur?',
    description:
      'Je kunt de gel ’s ochtends of ’s avonds aanbrengen. Het prettigste moment hangt af van wat je daarna op je gezicht doet.',
    answer:
      'Je kunt de gel ’s ochtends of ’s avonds aanbrengen. Het prettigste moment hangt af van wat je daarna op je gezicht doet.',
    image: '/jelly/aanbrengen.webp',
    source: [
      'American Academy of Dermatology over de volgorde van huidverzorging',
      'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order',
    ],
    sections: [
      {
        h: 'Een ochtend met make-up',
        p: [
          'Breng een dun laagje serum aan op je schone gezicht. Laat de gel even liggen terwijl je bijvoorbeeld je tanden poetst. Gebruik vervolgens je dagcrème en zonbescherming. Make-up komt als laatste.',
          'Merk je tijdens het aanbrengen van foundation dat er kleine rolletjes ontstaan? Probeer de volgende ochtend iets minder serum. Houd de hoeveelheid zonnebrand gelijk.',
        ],
      },
      {
        h: 'Een avond met meer tijd',
        p: [
          'Verwijder make-up en zonnebrand. Was je gezicht en verdeel de gel over je wangen, kin en voorhoofd. Sluit af met je gezichtscrème.',
          'Gebruik je ’s avonds een ander product met eigen instructies, zoals retinol? Dan kun je je hydraterende serum voor de ochtend bewaren.',
        ],
      },
      {
        h: 'Kies één vast moment',
        p: [
          'Zet de flacon naast het product dat je direct na de gel gebruikt. Dan heb je een geheugensteuntje en merk je na een paar keer of deze stap bij je past.',
        ],
      },
    ],
    faq: [
      {
        q: 'Moet ik de gel twee keer per dag gebruiken?',
        a: 'Dat hoeft niet. Kies eerst de ochtend of de avond en kijk hoe de gel aanvoelt met de rest van je routine.',
      },
      {
        q: 'Kan mijn serum onder zonnebrand?',
        a: 'Ja. Laat het serum zich eerst zetten. Breng je zonnebrand daarna als aparte laag aan.',
      },
    ],
  },
  {
    slug: 'met-niacinamide',
    title: 'Hyaluronzuur en niacinamide',
    accent: 'in één routine',
    metaTitle: 'Hoe gebruik je hyaluronzuur en niacinamide samen?',
    description:
      'Kijk eerst of je crème al niacinamide bevat. Misschien heb je aan die crème en een hydraterend serum genoeg.',
    answer:
      'Kijk eerst of je crème al niacinamide bevat. Misschien heb je aan die crème en een hydraterend serum genoeg.',
    image: '/jelly/druppel.webp',
    source: [
      'Cleveland Clinic over serums, crème en zonbescherming',
      'https://health.clevelandclinic.org/proper-skin-care-product-order',
    ],
    sections: [
      {
        h: 'Wat staat er al op je plank?',
        p: [
          'De stof niacinamide heet op het etiket meestal Niacinamide. Voor hyaluronzuur kun je ook zoeken naar Sodium Hyaluronate of Hydrolyzed Hyaluronic Acid.',
          'Pak je reiniger, serum en crème er eens bij. Je ziet dan snel of een ingrediënt al op meerdere plekken terugkomt.',
        ],
      },
      {
        h: 'Een combinatie met twee producten',
        p: [
          'Zit er niacinamide in je crème? Dan kun je na het reinigen eerst een serum met hyaluronzuur aanbrengen, gevolgd door je crème. Zo heb je beide ingrediënten in twee stappen.',
        ],
      },
      {
        h: 'Als beide producten serums zijn',
        p: [
          'Volg de gebruiksaanwijzingen van de twee flacons. Krijg je steeds een plakkerig laagje, dan kun je het ene serum ’s ochtends proberen en het andere ’s avonds.',
        ],
      },
    ],
    faq: [
      {
        q: 'Zit er niacinamide in Jelly Serum?',
        a: 'Op het etiket staat geen niacinamide. De gel bevat onder meer glycerine, Sodium PCA en twee vormen van hyaluronzuur.',
      },
      {
        q: 'Kan ik de twee serums in mijn hand mengen?',
        a: 'Gebruik ze afzonderlijk, tenzij de fabrikant expliciet beschrijft dat je ze kunt mengen. Zo kun je de hoeveelheid van elk product apart bepalen.',
      },
    ],
  },
  {
    slug: 'met-retinol',
    title: 'Hyaluronzuur naast',
    accent: 'je retinol',
    metaTitle: 'Hyaluronzuur en retinol gebruiken in dezelfde routine',
    description:
      'Gebruik je retinol in de avond? De eenvoudigste manier om er een hydraterend serum naast te gebruiken is om de gel naar de ochtend te verplaatsen.',
    answer:
      'Gebruik je retinol in de avond? De eenvoudigste manier om er een hydraterend serum naast te gebruiken is om de gel naar de ochtend te verplaatsen.',
    image: '/jelly/ritueel.webp',
    source: [
      'American Academy of Dermatology over retinoïden',
      'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
    ],
    sections: [
      {
        h: 'Houd de aanwijzingen op je retinol aan',
        p: [
          'Een gezichtscrème met retinol, een serum en een voorgeschreven product hebben elk hun eigen gebruiksaanwijzing. Die instructies gaan voor op een algemeen voorbeeld.',
          'Heb je een product op recept, vraag dan aan je arts of apotheker hoe je dit combineert met je verzorging.',
        ],
      },
      {
        h: 'Verdeel de stappen over de dag',
        p: [
          'Gebruik je hydraterende gel ’s ochtends op een schoon gezicht. Breng daarna je crème en zonbescherming aan. Laat je avondroutine zoals je die gewend bent.',
        ],
      },
      {
        h: 'Let op geur en alcohol',
        p: [
          'In Jelly Serum zitten parfum, patchoeli-olie en alcohol. Voelt je huid al gevoelig aan of zoek je vooral een geurvrije basis, kijk dan eerst naar de parfumvrije opties.',
        ],
      },
    ],
    faq: [
      {
        q: 'Bevat Jelly Serum retinol?',
        a: 'Nee, er staat geen retinol op de ingrediëntenlijst van het Jelly Serum.',
      },
      {
        q: 'Voorkomt hyaluronzuur irritatie van retinol?',
        a: 'Je kunt er niet op rekenen dat een hydraterend serum irritatie voorkomt. Blijf een product dat je huid irriteert niet gebruiken om aan de reactie te wennen. Bespreek aanhoudende klachten met een arts.',
      },
    ],
  },
  {
    slug: 'onder-make-up',
    title: 'Een serum onder',
    accent: 'je make-up',
    metaTitle: 'Zo gebruik je hyaluronzuur onder make-up',
    description:
      'Begin met een dunne laag gel. Als die zich heeft gezet, kun je verder met je crème, zonbescherming en make-up.',
    answer:
      'Begin met een dunne laag gel. Als die zich heeft gezet, kun je verder met je crème, zonbescherming en make-up.',
    image: '/jelly/gel.webp',
    source: [
      'American Academy of Dermatology over de volgorde van huidverzorging',
      'https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order',
    ],
    sections: [
      {
        h: 'Hoeveel gel heb je nodig?',
        p: [
          'Begin bij één wang en verdeel de gel met je vingertoppen. Als je vinger na een paar streken nog veel product meeneemt, kun je de rest over je andere wang verdelen.',
        ],
      },
      {
        h: 'Als er kleine rolletjes ontstaan',
        p: [
          'Soms komen bij het uitsmeren van foundation kleine vlokjes van de lagen eronder los. Dat wordt ook wel pilling genoemd. Het kan aan de hoeveelheid liggen, aan de combinatie van texturen of aan wrijven.',
          'Probeer één ochtend minder serum. Geef de lagen de volgende keer iets meer tijd. Verander één ding per keer, dan weet je wat voor jou verschil maakt.',
        ],
      },
      {
        h: 'Een alternatief op drukke ochtenden',
        p: [
          'Houd je make-upbasis zoals je die kent en gebruik de gel na het afhalen van je make-up in de avond. Dan hoef je geen extra tijd te plannen voor het intrekken.',
        ],
      },
    ],
    faq: [
      {
        q: 'Moet ik wachten met foundation?',
        a: 'Wacht tot de producten eronder niet meer verschuiven als je ze zacht aanraakt. Hoe lang dat duurt, verschilt per combinatie.',
      },
      {
        q: 'Kan ik het serum door mijn zonnebrand mengen?',
        a: 'Breng je zonnebrand altijd apart aan en houd de gebruiksaanwijzing aan. Zo kun je de aanbevolen hoeveelheid gelijkmatig verdelen.',
      },
    ],
  },
  {
    slug: 'mannen',
    title: 'Een serum gebruiken',
    accent: 'na het scheren',
    metaTitle: 'Hyaluronzuur voor mannen en je scheerroutine',
    description:
      'Gebruik je een serum op de plekken waar je scheert, dan tellen de geur en de alcohol op het etiket mee. Je kunt ook een ander moment van de dag kiezen.',
    answer:
      'Gebruik je een serum op de plekken waar je scheert, dan tellen de geur en de alcohol op het etiket mee. Je kunt ook een ander moment van de dag kiezen.',
    image: '/jelly/ochtend.webp',
    source: [
      'Thuisarts over de verzorging van een droge huid',
      'https://www.thuisarts.nl/droge-huid/ik-heb-droge-huid',
    ],
    sections: [
      {
        h: 'Begin bij je scheerroutine',
        p: [
          'Pak je scheergel, aftershave en gezichtscrème erbij. Zie je bij meerdere producten Parfum of Alcohol op de verpakking? Kijk dan of je nog een geparfumeerde laag wilt toevoegen.',
        ],
      },
      {
        h: 'Op een ochtend dat je scheert',
        p: [
          'Reageert je huid snel op aftershave of parfum, laat het Jelly Serum op de pas geschoren plekken dan staan. De formule bevat alcohol, parfum en patchoeli-olie. Een parfumvrije crème sluit dan wellicht beter aan.',
        ],
      },
      {
        h: 'Met een korte baard',
        p: [
          'Druppel eerst een beetje gel op je vingertoppen. Verdeel het over je voorhoofd en de vrije delen van je wangen. Voor de huid onder je baard kun je je haren opzij duwen zodat de gel op de huid komt.',
        ],
      },
    ],
    faq: [
      {
        q: 'Heb ik een apart mannenserum nodig?',
        a: 'Kies vooral op geur, textuur en op wat al in je routine zit. De ingrediënten op het etiket vertellen je daar meer over dan de doelgroep op de doos.',
      },
      {
        q: 'Is een serum ook een aftershave?',
        a: 'Het Jelly Serum is een hydraterende gel voor onder je crème. Het is niet ontwikkeld als aftershave.',
      },
    ],
  },
  {
    slug: 'serum-of-creme',
    title: 'Een serum, een crème',
    accent: 'of allebei?',
    metaTitle: 'Wat is het verschil tussen een serum en een crème?',
    description:
      'Een serum kun je dun aanbrengen onder je crème. Als je maar één hydraterend product wilt gebruiken, is een gezichtscrème een goed begin.',
    answer:
      'Een serum kun je dun aanbrengen onder je crème. Als je maar één hydraterend product wilt gebruiken, is een gezichtscrème een goed begin.',
    image: '/jelly/plank.webp',
    source: [
      'Cleveland Clinic over serums, crème en zonbescherming',
      'https://health.clevelandclinic.org/proper-skin-care-product-order',
    ],
    sections: [
      {
        h: 'Wat zit er in je crème?',
        p: [
          'Pak je potje of tube erbij. Zie je Glycerin of Sodium Hyaluronate op het etiket? Dan bevat je crème al vochtbinders die je ook in een serum kunt vinden. Een crème bevat vaak ook vetten of oliën die helpen het verlies van vocht te beperken.',
        ],
      },
      {
        h: 'Wanneer voegt een serum iets toe?',
        p: [
          'Misschien vind je de crème die je gebruikt prettig maar wil je op je wangen een extra, lichte laag. Je kunt het serum plaatselijk aanbrengen en dan zoals gewoonlijk je crème verdelen.',
        ],
      },
      {
        h: 'Vergelijk de textuur',
        p: [
          'Een gelserum zoals Jelly Serum blijft als een druppel op je vingertop liggen. Een gelcrème kan in het potje ook doorschijnend lijken, maar is bedoeld als crème. Kijk daarom ook naar de gebruiksaanwijzing.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kan ik mijn crème vervangen door Jelly Serum?',
        a: 'Jelly Serum is gemaakt voor onder een crème. Wil je één product, kijk dan ook naar een hydraterende gezichtscrème.',
      },
      {
        q: 'Wat breng ik eerst aan?',
        a: 'Breng het serum na het reinigen aan. Gebruik daarna je crème. Overdag komt je zonbescherming daar weer overheen.',
      },
    ],
  },
  {
    slug: 'vochtarme-huid',
    title: 'Als je huid',
    accent: 'trekkerig aanvoelt',
    metaTitle: 'Een trekkerige huid en een serum met hyaluronzuur',
    description:
      'Een trekkerig gevoel na het wassen kan verschillende oorzaken hebben. Kijk eerst naar je reiniger en crème voordat je een nieuw serum toevoegt.',
    answer:
      'Een trekkerig gevoel na het wassen kan verschillende oorzaken hebben. Kijk eerst naar je reiniger en crème voordat je een nieuw serum toevoegt.',
    image: '/jelly/aanbrengen.webp',
    source: [
      'Thuisarts over de verzorging van een droge huid',
      'https://www.thuisarts.nl/droge-huid/ik-heb-droge-huid',
    ],
    sections: [
      {
        h: 'Het moment waarop je het merkt',
        p: [
          'Voelt je huid meteen na het douchen strak? Let eens op de temperatuur van het water en hoe lang je doucht. Thuisarts adviseert bij een droge huid kort en lauw te douchen en weinig zeep te gebruiken.',
        ],
      },
      {
        h: 'Wat een vochtbinder doet',
        p: [
          'Hyaluronzuur en glycerine helpen water vast te houden in de bovenste huidlaag. Je vindt ze in serums, maar ook in veel gezichtscrèmes. Heb je al een crème die goed bevalt, kijk dan eens of ze daar al in zitten.',
        ],
      },
      {
        h: 'Als je huid snel reageert',
        p: [
          'Kies bij een droge, gevoelige huid bij voorkeur een ongeparfumeerde crème. Jelly Serum bevat parfum, patchoeli-olie en alcohol. Dat is belangrijk om te weten als je die stoffen wilt vermijden.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kan mijn huid glimmen en toch trekkerig voelen?',
        a: 'Ja, je kunt bijvoorbeeld een glimmend voorhoofd en droge wangen hebben. Je hoeft op elk deel van je gezicht niet evenveel product aan te brengen.',
      },
      {
        q: 'Wanneer kan ik beter advies vragen?',
        a: 'Neem contact op met je huisarts als de droogte aanhoudt of als je veel last hebt van jeuk, pijn of kloven.',
      },
    ],
  },
  {
    slug: 'winter',
    title: 'Je gezichtsverzorging',
    accent: 'in de winter',
    metaTitle: 'Hyaluronzuur in de winter en bij droge lucht',
    description:
      'Fietsen in de kou en daarna een dag in een verwarmde kamer. Als je wangen dan strak aanvoelen, begin bij de crème die je na het wassen gebruikt.',
    answer:
      'Fietsen in de kou en daarna een dag in een verwarmde kamer. Als je wangen dan strak aanvoelen, begin bij de crème die je na het wassen gebruikt.',
    image: '/jelly/plank.webp',
    source: [
      'American Academy of Dermatology over een droge huid',
      'https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin',
    ],
    sections: [
      {
        h: 'Van buiten naar binnen',
        p: [
          'Een lange, hete douche is verleidelijk als je net uit de kou komt. Bij een droge huid is een korte, lauwe douche prettiger. Dep je gezicht voorzichtig droog en gebruik een crème.',
        ],
      },
      {
        h: 'Je gel onder een rijkere crème',
        p: [
          'Gebruik je al een hydraterend serum? Kijk dan eerst wat een andere crème op je wangen doet. Je kunt de gel dun aanbrengen en er een rijkere crème over verdelen.',
        ],
      },
      {
        h: 'Een andere avondroutine',
        p: [
          'Vind je meerdere laagjes lastig onder een sjaal of make-up? Bewaar het serum voor de avond, als je je gezicht hebt gereinigd. Kijk of je met je gewone dagcrème en zonbescherming de ochtend prettig doorkomt.',
        ],
      },
    ],
    faq: [
      {
        q: 'Heb ik een apart winterserum nodig?',
        a: 'Als je gebruikelijke producten prettig aanvoelen, kun je daar gewoon mee doorgaan. Je kunt ook alleen op droge plekken wat meer crème aanbrengen.',
      },
      {
        q: 'Past Jelly Serum bij een heel droge huid?',
        a: 'Kies als basis een verzorgende crème die je goed verdraagt. De gel van MAUYI bevat alcohol, parfum en patchoeli-olie. Houd daar rekening mee als je huid snel reageert.',
      },
    ],
  },
  {
    slug: 'vette-huid',
    title: 'Hydratatie voor een huid',
    accent: 'die snel glimt',
    metaTitle: 'Hyaluronzuur gebruiken bij een vette huid',
    description:
      'Een glimmend voorhoofd en wangen die droog aanvoelen, kunnen op hetzelfde gezicht voorkomen. Je kunt per plek bepalen waar je de gel prettig vindt.',
    answer:
      'Een glimmend voorhoofd en wangen die droog aanvoelen, kunnen op hetzelfde gezicht voorkomen. Je kunt per plek bepalen waar je de gel prettig vindt.',
    image: '/jelly/ochtend.webp',
    source: [
      'Cleveland Clinic over serums, crème en zonbescherming',
      'https://health.clevelandclinic.org/proper-skin-care-product-order',
    ],
    sections: [
      {
        h: 'Wat wil je veranderen?',
        p: [
          'Wil je vooral minder glans, of voelt je gezicht na het reinigen strak aan? Hyaluronzuur is een vochtbinder. Een hydraterend serum is dus een andere keuze dan een matterende crème.',
        ],
      },
      {
        h: 'Een dunne laag op je wangen',
        p: [
          'Breng na het reinigen een beetje gel aan op de plekken waar je die wilt voelen. Strijk het uit met je vingertoppen. Gebruik daarna je crème en overdag ook je zonbescherming.',
        ],
      },
      {
        h: 'Lees verder dan het woord gel',
        p: [
          'Een geltextuur zegt op zichzelf weinig over de aanwezigheid van geurstoffen. In Jelly Serum zitten parfum, patchoeli-olie en alcohol. Kies je liever parfumvrij, vergelijk dan de etiketten.',
        ],
      },
    ],
    faq: [
      {
        q: 'Werkt de gel tegen puistjes?',
        a: 'Het Jelly Serum is bedoeld voor hydratatie. Bij aanhoudende acne kan je huisarts je helpen een behandeling te kiezen.',
      },
      {
        q: 'Moet er gel op mijn hele gezicht?',
        a: 'Je kunt beginnen op je wangen en je voorhoofd of neus overslaan als extra verzorging daar te zwaar aanvoelt.',
      },
    ],
  },
  {
    slug: 'gel-serum',
    title: 'Wat maakt een serum',
    accent: 'een gel?',
    metaTitle: 'Gel of vloeibaar serum met hyaluronzuur',
    description:
      'Het verschil voel je al voordat de druppel je gezicht raakt. Een vloeibaar serum loopt snel uit. Een gel blijft even op je vingertop liggen.',
    answer:
      'Het verschil voel je al voordat de druppel je gezicht raakt. Een vloeibaar serum loopt snel uit. Een gel blijft even op je vingertop liggen.',
    image: '/jelly/gel.webp',
    source: [
      'Cleveland Clinic over serums, crème en zonbescherming',
      'https://health.clevelandclinic.org/proper-skin-care-product-order',
    ],
    sections: [
      {
        h: 'Hoe de gel zijn vorm houdt',
        p: [
          'In het Jelly Serum zorgen Cellulose Gum en Algin voor structuur. Aan de pipet zie je de gel eerst iets uitrekken. Onder je vingers verdeelt hij zich in een dunne laag.',
        ],
      },
      {
        h: 'Wat dikte je vertelt',
        p: [
          'De dikte zegt iets over het aanbrengen. Bij een gel kun je rustig eerst één wang doen. Een dun serum kun je snel tussen je handpalmen verdelen. Hoeveel hyaluronzuur erin zit, kun je niet aan de dikte aflezen.',
        ],
      },
      {
        h: 'Wat je merkt onder je crème',
        p: [
          'Blijft het laagje lang plakken, probeer dan de volgende keer een kleinere hoeveelheid. Wacht tot de gel minder glad aanvoelt voordat je je crème aanbrengt.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is een jelly hetzelfde als een gelcrème?',
        a: 'Jelly beschrijft hier de textuur van een serum. Een gelcrème gebruik je doorgaans op de plek van je gezichtscrème.',
      },
      {
        q: 'Waar staan de verdikkers op het etiket?',
        a: 'Bij MAUYI staan Cellulose Gum en Algin na Sodium PCA en vóór Lactobacillus Ferment Lysate. Je vindt de hele lijst bij de ingrediënten.',
      },
    ],
  },
]

export type Competitor = {
  slug: string
  brand: string
  product: string
  type: string
  fragrance: string
  summary: string
  tip: string
  note: string
  source: string
  inci?: string
}

// Each entry describes one identified variant. Keep the product link in sync with its INCI.
export const competitors: Competitor[] = [
  {
    slug: 'the-ordinary',
    brand: 'The Ordinary',
    product: 'Hyaluronic Acid 2% + B5 (with Ceramides)',
    type: 'Waterig serum met hyaluronzuur, ceramiden en provitamine B5.',
    fragrance: 'Geen parfum vermeld',
    summary:
      'Deze variant van The Ordinary combineert meerdere vormen van hyaluronzuur met ceramiden en panthenol. Bij MAUYI geven algin en cellulosegom de gel zijn structuur. De formule bevat ook parfum en patchoeli-olie.',
    tip: 'Geef je de voorkeur aan ceramiden en panthenol in dezelfde stap? Kijk dan naar de versie met ceramiden.',
    note: 'De naam lijkt sterk op die van de Original Formulation. Controleer of er “with Ceramides” op je verpakking staat.',
    source: 'https://theordinary.com/en-nl/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html',
    inci: 'https://www.douglas.nl/nl/p/5011256017',
  },
  {
    slug: 'cerave',
    brand: 'CeraVe',
    product: 'Hydrating Hyaluronic Acid Serum',
    type: 'Hydraterend serum met ceramiden, hyaluronzuur en vitamine B5.',
    fragrance: 'Parfumvrij',
    summary:
      'CeraVe combineert hyaluronzuur met ceramiden en geeft aan dat dit serum parfumvrij is. MAUYI combineert hyaluronzuur met glycerine en Sodium PCA in een geparfumeerde gel.',
    tip: 'Kies je verzorging op de afwezigheid van parfum? Dan sluit dit serum van CeraVe beter aan op je wensen.',
    note: 'CeraVe heeft ook hydraterende gezichtscrèmes. De ingrediënten hieronder horen bij het serum.',
    source: 'https://www.cerave.nl/huidverzorging/serum-hydratant-acide-hyaluronique',
  },
  {
    slug: 'la-roche-posay',
    brand: 'La Roche-Posay',
    product: 'Hyalu B5 Suractivated Serum',
    type: 'Serum met hyaluronzuur, panthenol en madecassoside.',
    fragrance: 'Bevat parfum',
    summary:
      'Op beide etiketten staat parfum. Bij de Nederlandse Hyalu B5 Suractivated vind je ook panthenol en madecassoside. In Jelly Serum lees je onder meer Sodium PCA, algin en patchoeli-olie.',
    tip: 'Let je op vitamine B5? Je herkent deze in de formule van La Roche-Posay aan de naam Panthenol. Als je parfum wilt vermijden, kun je beter verder vergelijken.',
    note: 'We gebruiken de Nederlandse ingrediëntenlijst van Hyalu B5 Suractivated Serum. Andere versies, zoals oogproducten uit de Hyalu B5-lijn, hebben een eigen samenstelling.',
    source: 'https://www.laroche-posay.nl/hyalu-b5/hyalu-b5-suractivated-serum',
  },
  {
    slug: 'vichy',
    brand: 'Vichy',
    product: 'Minéral 89 Booster',
    type: 'Booster met vulkanisch water, glycerine en Sodium Hyaluronate.',
    fragrance: 'Parfumvrij',
    summary:
      'De Minéral 89 Booster en Jelly Serum bevatten allebei glycerine en Sodium Hyaluronate. De booster van Vichy is parfumvrij. De gel van MAUYI bevat parfum en patchoeli-olie.',
    tip: 'Heb je liever een pompje? Vichy beschrijft het gebruik met een pompje. De flacon van MAUYI heeft een pipet waarmee je druppels op je vingertoppen laat vallen.',
    note: 'Kijk naar de Booster uit de Minéral 89-lijn. Er zijn ook crèmes en producten met een zonnefilter onder die naam.',
    source: 'https://www.vichy.nl/alle-producten/huidverzorging/gezichtsserums/droge-huid/mineral-89-booster',
  },
  {
    slug: 'neutrogena',
    brand: 'Neutrogena',
    product: 'Hydro Boost Water Gel',
    type: 'Hydraterende gelcrème met glycerine, dimethicone en hyaluronzuur.',
    fragrance: 'Bevat parfum',
    summary:
      'Hydro Boost Water Gel is een gelcrème. Je kunt hem dus op de plek van je gezichtscrème gebruiken. Jelly Serum is een gel die je vóór je eigen crème aanbrengt. Bij beide staat parfum op het etiket.',
    tip: 'Wil je na het wassen van je gezicht één hydraterend product gebruiken? Kijk dan eerst naar de gelcrème. Als je al een crème hebt die je graag gebruikt, kun je een serum eronder overwegen.',
    note: 'Bron voor de Water Gel is de Britse productpagina. Beschikbaarheid en samenstelling kunnen per land verschillen. Controleer bij aankoop je lokale verpakking.',
    source: 'https://www.neutrogena.co.uk/skincare/moisturisers/hydro-boost-water-gel',
  },
  {
    slug: 'paulas-choice',
    brand: 'Paula’s Choice',
    product: 'Hyaluronic Acid Booster',
    type: 'Booster met onder meer hyaluronzuur, glycerine en ceramiden.',
    fragrance: 'Parfumvrij',
    summary:
      'De booster van Paula’s Choice kun je volgens het merk apart gebruiken of door je serum of nachtcrème mengen. Jelly Serum is bedoeld als losse laag tussen het reinigen en je crème.',
    tip: 'Zoek je een parfumvrije booster om door je nachtcrème te mengen? Paula’s Choice geeft hiervoor een gebruiksaanwijzing op de productpagina.',
    note: 'Gebruik de instructies van de betreffende booster. Dat je één product kunt mengen, geldt niet automatisch voor andere producten.',
    source: 'https://www.paulaschoice.nl/nl/hyaluronic-acid-booster/m7860.html',
  },
  {
    slug: 'indeed-labs',
    brand: 'Indeed Labs',
    product: 'Hydraluron Moisture Serum',
    type: 'Serum op waterbasis met Sodium Hyaluronate en een extract van rode alg.',
    fragrance: 'Parfumvrij',
    summary:
      'Beide producten hebben een geltextuur. Indeed Labs vermeldt een parfumvrije formule met Sodium Hyaluronate en rode-algenextract. In het Jelly Serum zitten twee vormen van hyaluronzuur en parfum.',
    tip: 'Wie de textuur van een gel zoekt én parfum vermijdt, kan de Hydraluron Moisture Serum bekijken.',
    note: 'De vergelijking gaat over het serum. De producten met vergelijkbare namen uit de Hydraluron-lijn hebben elk een eigen etiket.',
    source: 'https://indeedlabs.com/products/hydraluron-moisture-serum',
  },
]

export const competitorBySlug = (slug: string) => competitors.find((c) => c.slug === slug)
export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug)
