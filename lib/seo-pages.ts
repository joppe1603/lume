export type SeoSection = { h: string; p: string[] }
export type SeoFaq = { q: string; a: string; id?: string; link?: [string, string]; sources?: [string, string][] }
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
    image: '/journal-skincare-volgorde.jpg',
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
        id: 'vraag-vitamine-c-moment',
        q: 'Gebruik ik een vitamine C-serum in de ochtend of de avond naast hyaluronzuur?',
        link: ['Hoe vaak gebruik je vitamine C?', '/journal/vitamine-c-serum-gids#vraag-vitamine-c-hoe-vaak'],
        a: 'Een praktische verdeling is vitamine C in de ochtend, gevolgd door crème en zonnebrand, en je hydraterende serum in de avond. Zo draag je minder laagjes onder je make-up. Kijk ook naar de gebruiksaanwijzing op beide flacons.',
      },
      {
        id: 'vraag-vitamine-c-hyaluron',
        q: 'Wat komt eerst, vitamine C of hyaluronzuur?',
        a: 'Gebruik je vitamine C in een serum en hyaluronzuur in een crème, begin dan met het serum. Heb je twee serums, dan kun je het vitamine C-serum in de ochtend gebruiken en het hydraterende serum in de avond. Kijk op het etiket van beide producten.',
        link: ['Zo herken je de verschillende vormen van vitamine C', '/journal/vitamine-c-serum-gids#vraag-vitamine-c-etiket'],
      },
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
    image: '/journal-niacinamide.jpg',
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
        id: 'vraag-hyaluron-niacinamide',
        q: 'Gebruik je eerst niacinamide of hyaluronzuur?',
        a: 'Kijk naar het soort product. Bij een dun serum met hyaluronzuur en een crème met niacinamide komt het serum eerst. Zit niacinamide in een serum en hyaluronzuur in je crème, dan draai je de ingrediënten dus om. Gebruik je twee serums, volg dan beide etiketten of verdeel ze over de ochtend en avond.',
        link: ['Controleer de samenstelling van je eigen crème', '/journal/niacinamide-gevoelige-huid#vraag-niacinamide-dubbel'],
      },
      {
        q: 'Hoe herken ik niacinamide in een serum met hyaluronzuur?',
        a: 'Zoek op het volledige etiket naar Niacinamide en naar Hyaluronic Acid of Sodium Hyaluronate. Staan beide erop, dan zitten ze al in één formule.',
      },
      {
        id: 'vraag-combinatieserum-zwangerschap',
        q: 'Hoe controleer ik een combinatieserum als ik zwanger ben?',
        a: 'Bekijk de hele ingrediëntenlijst van het serum, ook als de voorkant alleen niacinamide en hyaluronzuur noemt. Vermijd retinoïden zoals retinol tijdens de zwangerschap. Neem bij twijfel een foto van het etiket mee naar je verloskundige, apotheker of arts.',
        link: ['Wat weten we over niacinamide tijdens de zwangerschap?', '/journal/bakuchiol-zwangerschap#vraag-zwangerschap-niacinamide'],
        sources: [['American Academy of Dermatology over zwangerschap', 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care']],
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
    image: '/editorial-avond.jpg',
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
          'Wil je parfum vermijden? Zoek op de ingrediëntenlijst naar Parfum of Fragrance. Controleer ook een nieuwe flacon, want een formule kan veranderen.',
        ],
      },
    ],
    faq: [
      {
        id: 'vraag-retinol-hyaluronzuur',
        q: 'Wat is beter, retinol of hyaluronzuur?',
        link: ['Lees hoe je met retinol begint', '/journal/retinol-beginners-gids#vraag-retinol-concentratie'],
        a: 'Voor hydratatie past hyaluronzuur bij je vraag. Retinol is een vitamine A-derivaat dat je om andere redenen kiest, zoals fijne lijntjes. Het kan de huid irriteren. Kies dus eerst wat je met je routine wilt doen.',
      },
      {
        id: 'vraag-retinol-hyaluron-volgorde',
        q: 'Gebruik ik eerst retinol of hyaluronzuur?',
        a: 'Je kunt de twee over de dag verdelen. Gebruik het hydraterende serum ’s ochtends onder je crème en zonnebrand. Bewaar retinol voor de avond en volg de aanwijzing op de verpakking. Een crème met hyaluronzuur kan ook al de hydraterende stap zijn.',
        link: ['Wanneer breng je crème aan bij retinol?', '/journal/retinol-beginners-gids#vraag-retinol-creme'],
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
    image: '/editorial-skin.jpg',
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
        id: 'vraag-serum-rolletjes',
        q: 'Waarom gaat mijn serum rollen onder make-up?',
        a: 'Bij het wrijven kunnen laagjes verzorging, zonnebrand en foundation samen loskomen. Dat heet pilling. Dep je foundation eens voorzichtig op de huid. Blijft het gebeuren? Probeer het serum ’s avonds. Gebruik overdag steeds de aanbevolen hoeveelheid zonnebrand en breng die apart aan.',
        link: ['Foundation, concealer en CC-stick vergelijken', '/shop/make-up/teint#vergelijken'],
        sources: [['Onderzoek naar rolletjes bij het aanbrengen van verzorging en make-up', 'https://pubmed.ncbi.nlm.nih.gov/39092468/']],
      },
      {
        id: 'vraag-serum-makeup',
        q: 'Hoe draag ik een serum onder make-up?',
        a: 'Breng een dun serum aan na het reinigen en volg met je crème en zonnebrand. Begin met foundation als de producten eronder niet meer verschuiven bij een lichte aanraking. Blijven er rolletjes ontstaan, probeer het serum dan eens in de avond.',
        link: ['De volgorde van dagcrème, SPF en make-up', '/journal/zonnebescherming-skincare-routine#vraag-spf-volgorde'],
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
    image: '/journal-minder-beter.jpg',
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
          'Prikt een product na het scheren? Spoel het af. Controleer de gebruiksaanwijzing en laat het product weg zolang de huid geïrriteerd is.',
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
        id: 'vraag-serum-mannen',
        q: 'Hebben mannen een apart serum met hyaluronzuur nodig?',
        link: ['Zo vergelijk je serums met hyaluronzuur', '/journal/hyaluronzuur-serum-gids#vraag-hyaluron-kiezen'],
        a: 'Kies vooral op geur, textuur en op wat al in je routine zit. De ingrediënten op het etiket vertellen je daar meer over dan de doelgroep op de doos.',
      },
      {
        q: 'Is een serum ook een aftershave?',
        a: 'Een hydraterend serum heeft een andere functie. Controleer op de verpakking of het product geschikt is voor direct na het scheren.',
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
    image: '/editorial-texture.jpg',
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
          'Een gelserum en een gelcrème kunnen allebei doorschijnend zijn. Kijk naar de gebruiksaanwijzing. Een serum komt vaak onder je crème. Een gelcrème kan juist je laatste verzorgende laag zijn.',
        ],
      },
    ],
    faq: [
      {
        id: 'vraag-serum-dagcreme',
        q: 'Wat is het verschil tussen een serum en een dagcrème?',
        a: 'Een serum is een extra verzorgingsstap, vaak een vloeistof of gel. Een dagcrème bevat meestal ook vetten die helpen vocht vast te houden. Je kunt alleen een crème gebruiken of er eerst een dun serum onder aanbrengen.',
        link: ['Vergelijk lichte en volle dagcrèmes', '/shop/gezicht/gezichtscremes#vergelijken'],
      },
      {
        id: 'vraag-serum-betekenis',
        q: 'Wat is een serum voor je huid?',
        a: 'Een serum is een verzorgingsproduct dat je meestal na het wassen aanbrengt. Wat het doet, hangt af van de formule. Een serum met hyaluronzuur bindt bijvoorbeeld water. Of je zo’n extra laag prettig vindt kun je beoordelen naast de crème die je gebruikt.',
        link: ['Kies een textuur die bij je past', '/serumtest'],
      },
      {
        q: 'Kan ik mijn crème vervangen door een gelserum?',
        a: 'Een gelserum breng je doorgaans vóór een crème aan. Wil je één verzorgende laag, vergelijk dan ook gelcrèmes en andere hydraterende gezichtscrèmes.',
      },
      {
        id: 'vraag-serum-eerst',
        q: 'Breng je eerst serum of dagcrème aan?',
        a: 'Breng een dun serum aan na het reinigen en gebruik daarna dagcrème. Overdag komt je zonbescherming daar weer overheen. Kijk bij een olie of balsem op het etiket, want die kan juist als laatste verzorgingsstap bedoeld zijn.',
        link: ['Hoe draag ik zonnebrand onder make-up?', '/journal/zonnebescherming-skincare-routine#vraag-spf-volgorde'],
      },
    ],
  },
  {
    slug: 'vochtarme-huid',
    title: 'Als je huid',
    accent: 'trekkerig aanvoelt',
    metaTitle: 'Vochtarme huid herkennen en verzorgen na het wassen',
    description:
      'Een trekkerig gevoel na het wassen kan verschillende oorzaken hebben. Kijk eerst naar je reiniger en crème voordat je een nieuw serum toevoegt.',
    answer:
      'Een trekkerig gevoel na het wassen kan verschillende oorzaken hebben. Kijk eerst naar je reiniger en crème voordat je een nieuw serum toevoegt.',
    image: '/journal-barriere.jpg',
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
          'Kies bij een droge, gevoelige huid bij voorkeur een ongeparfumeerde crème. Lees of de ingrediënten die je wilt vermijden op het etiket van je serum staan.',
        ],
      },
    ],
    faq: [
      {
        id: 'vraag-vochtarme-huid',
        q: 'Hoe herken ik een vochtarme huid?',
        a: 'Je huid kan na het wassen strak aanvoelen, ook als je voorhoofd later op de dag glimt. Dat gevoel alleen zegt weinig over de oorzaak. Let op wat je bij het wassen gebruikt en hoe je huid aanvoelt na je gewone crème. Bespreek aanhoudende klachten met je huisarts.',
        link: ['Bekijk een eenvoudige routine voor een droge huid', '/journal/droge-huid-routine-verzorging#vraag-routine-droog'],
      },
      {
        id: 'vraag-vochtarme-creme',
        q: 'Welke crème kies ik als mijn huid na het wassen trekt?',
        a: 'Kijk eerst of een parfumvrije crème de hele dag prettig blijft zitten. Droge wangen kunnen een wat vollere crème verdragen, terwijl je op je voorhoofd misschien liever minder aanbrengt. Je kunt beide uitproberen met dezelfde crème.',
        link: ['Zet lichte en volle crèmes naast elkaar', '/shop/gezicht/gezichtscremes#vergelijken'],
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
    image: '/journal-droge-huid.jpg',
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
        q: 'Is een serum genoeg bij een heel droge huid?',
        a: 'Een crème of zalf vormt vaak een prettigere basis voor een droge huid. Gebruik je ook een hydraterend serum, dan kun je het onder je crème aanbrengen.',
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
    image: '/journal-porieen.jpg',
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
          'Een geltextuur zegt op zichzelf weinig over de aanwezigheid van geurstoffen. Vergelijk de ingrediëntenlijsten als je parfum liever vermijdt.',
        ],
      },
    ],
    faq: [
      {
        q: 'Werkt de gel tegen puistjes?',
        a: 'Een hydraterende gel is geen behandeling voor acne. Heb je veel last van puistjes of ontstaan er littekens, bespreek dat dan met je huisarts.',
      },
      {
        id: 'vraag-vette-huid-serum',
        q: 'Welk serum past bij een vette huid?',
        a: 'Zoek je lichte hydratatie, probeer dan een dun serum op de plekken die na het wassen strak aanvoelen. Je kunt je glimmende voorhoofd overslaan. Gebruik je liever één product, kijk dan of je eigen crème al prettig genoeg zit.',
        link: ['Vergelijk een gel met een dun serum', '/hyaluronzuur-serum/gel-serum'],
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
    image: '/journal-hyaluronzuur.jpg',
    source: [
      'Cleveland Clinic over serums, crème en zonbescherming',
      'https://health.clevelandclinic.org/proper-skin-care-product-order',
    ],
    sections: [
      {
        h: 'Hoe de gel zijn vorm houdt',
        p: [
          'Een gel vloeit minder snel weg dan een waterig serum. Daardoor kun je kleine hoeveelheden over je gezicht verdelen. In de ingrediëntenlijst kun je verdikkers zoals Cellulose Gum of Xanthan Gum tegenkomen.',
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
        q: 'Is een gelserum hetzelfde als een gelcrème?',
        a: 'Een gelserum gebruik je meestal onder een crème. Een gelcrème kan juist de plaats van een gezichtscrème innemen. De gebruiksaanwijzing geeft de doorslag.',
      },
      {
        q: 'Waar staan de verdikkers op het etiket?',
        a: 'Zoek in de volledige ingrediëntenlijst bijvoorbeeld naar Cellulose Gum of Xanthan Gum. De plek in de lijst vertelt je niet precies hoe dik een formule is.',
      },
    ],
  },
]

export type Competitor = {
  headline: string
  decision: string
  kind: 'serum' | 'booster' | 'cream'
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
    headline: 'Alternatief voor The Ordinary Hyaluronic Acid 2% + B5?',
    decision: 'Zoek je ceramiden en vitamine B5 in één serum? The Ordinary combineert die in de versie met ceramiden. Het hydraterende serum van MAUYI combineert hyaluronzuur met betaïne en jojobaolie.',
    slug: 'the-ordinary', kind: 'serum',
    brand: 'The Ordinary',
    product: 'Hyaluronic Acid 2% + B5 (with Ceramides)',
    type: 'Waterig serum met hyaluronzuur, ceramiden en provitamine B5.',
    fragrance: 'Geen parfum vermeld',
    summary:
      'De versie met ceramiden van The Ordinary combineert meerdere vormen van hyaluronzuur met panthenol. Wil je vooral een vloeibare stap onder je crème? Vergelijk de samenstelling en de gebruiksaanwijzing per product.',
    tip: 'Geef je de voorkeur aan ceramiden en panthenol in dezelfde stap? Kijk dan naar de versie met ceramiden.',
    note: 'De naam lijkt sterk op die van de Original Formulation. Controleer of er “with Ceramides” op je verpakking staat.',
    source: 'https://theordinary.com/en-nl/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html',
    inci: 'https://www.douglas.nl/nl/p/5011256017',
  },
  {
    headline: 'CeraVe hyaluronzuurserum of een parfumvrije dagcrème?',
    decision: 'Beide zijn parfumvrij. Kies het serum van CeraVe als je al een crème gebruikt en ceramiden wilt toevoegen. De MAUYI dagcrème met hyaluronzuur kun je ook als enige verzorgende laag gebruiken.',
    slug: 'cerave', kind: 'serum',
    brand: 'CeraVe',
    product: 'Hydrating Hyaluronic Acid Serum',
    type: 'Hydraterend serum met ceramiden, hyaluronzuur en vitamine B5.',
    fragrance: 'Parfumvrij',
    summary:
      'CeraVe noemt voor dit serum hyaluronzuur en ceramiden en vermeldt dat het parfumvrij is. Bepaal eerst of je een serum voor onder je crème wilt, of liever een parfumvrije dagcrème als enige verzorgende laag.',
    tip: 'Zoek je specifiek een parfumvrij serum? CeraVe vermeldt dit bij de hier getoonde uitvoering. Controleer ook de verpakking die je koopt.',
    note: 'CeraVe heeft ook hydraterende gezichtscrèmes. De ingrediënten hieronder horen bij het serum.',
    source: 'https://www.cerave.nl/huidverzorging/serum-hydratant-acide-hyaluronique',
  },
  {
    headline: 'La Roche-Posay Hyalu B5 of een parfumvrije crème?',
    decision: 'Hyalu B5 Suractivated is een serum met panthenol en parfum. Wil je hyaluronzuur in een parfumvrije dagcrème, dan kun je die stap invullen met de gezichtscrème van MAUYI.',
    slug: 'la-roche-posay', kind: 'serum',
    brand: 'La Roche-Posay',
    product: 'Hyalu B5 Suractivated Serum',
    type: 'Serum met hyaluronzuur, panthenol en madecassoside.',
    fragrance: 'Bevat parfum',
    summary:
      'Op de Nederlandse ingrediëntenlijst van Hyalu B5 Suractivated staan onder meer panthenol, madecassoside en parfum. Kies bij het vergelijken eerst welke ingrediënten je wilt en of je een serum of een crème zoekt.',
    tip: 'Let je op vitamine B5? Je herkent deze in de formule van La Roche-Posay aan de naam Panthenol. Als je parfum wilt vermijden, kun je beter verder vergelijken.',
    note: 'We gebruiken de Nederlandse ingrediëntenlijst van Hyalu B5 Suractivated Serum. Andere versies, zoals oogproducten uit de Hyalu B5-lijn, hebben een eigen samenstelling.',
    source: 'https://www.laroche-posay.nl/hyalu-b5/hyalu-b5-suractivated-serum',
  },
  {
    headline: 'Vichy Minéral 89 of een hydraterend serum?',
    decision: 'De Minéral 89 Booster van Vichy is parfumvrij. Zoek je juist een vloeibaar serum met jojobaolie en rozenwater voor onder je crème? Die combinatie vind je in het hydraterende serum van MAUYI.',
    slug: 'vichy', kind: 'booster',
    brand: 'Vichy',
    product: 'Minéral 89 Booster',
    type: 'Booster met vulkanisch water, glycerine en Sodium Hyaluronate.',
    fragrance: 'Parfumvrij',
    summary:
      'De Minéral 89 Booster bevat onder meer glycerine en Sodium Hyaluronate. Vichy noemt de formule parfumvrij en plaatst de booster na het reinigen.',
    tip: 'Vichy geeft aan dat je de booster met een pompje doseert. Vergelijk de prijs per ml op basis van de flacon die je daadwerkelijk wilt bestellen.',
    note: 'Kijk naar de Booster uit de Minéral 89-lijn. Er zijn ook crèmes en producten met een zonnefilter onder die naam.',
    source: 'https://www.vichy.nl/alle-producten/huidverzorging/gezichtsserums/droge-huid/mineral-89-booster',
  },
  {
    headline: 'Neutrogena Hydro Boost of een gel voor onder je crème?',
    decision: 'De Britse Hydro Boost Water Gel van Neutrogena is een gelcrème. De Hyalurongel van MAUYI is een dunne gel met aloë vera en witte thee die je vóór je crème aanbrengt.',
    slug: 'neutrogena', kind: 'cream',
    brand: 'Neutrogena',
    product: 'Hydro Boost Water Gel',
    type: 'Hydraterende gelcrème met glycerine, dimethicone en hyaluronzuur.',
    fragrance: 'Bevat parfum',
    summary:
      'Hydro Boost Water Gel is een gelcrème en kan de stap van je gezichtscrème invullen. Een gelserum breng je meestal eerder in je routine aan. De Britse Water Gel vermeldt parfum.',
    tip: 'Vergelijk je de Water Gel met een andere crème? Kijk bij beide naar geur en inhoud. Controleer ook of je een andere versie van de Water Gel voor je hebt.',
    note: 'Bron voor de Water Gel is de Britse productpagina. Beschikbaarheid en samenstelling kunnen per land verschillen. Controleer bij aankoop je lokale verpakking.',
    source: 'https://www.neutrogena.co.uk/skincare/moisturisers/hydro-boost-water-gel',
  },
  {
    headline: 'Alternatief voor de Paula’s Choice Hyaluronic Acid Booster?',
    decision: 'Wil je de booster door je nachtcrème mengen? Paula’s Choice geeft hiervoor instructies. Het hydraterende serum van MAUYI gebruik je als aparte laag vóór je crème.',
    slug: 'paulas-choice', kind: 'booster',
    brand: 'Paula’s Choice',
    product: 'Hyaluronic Acid Booster',
    type: 'Booster met onder meer hyaluronzuur, glycerine en ceramiden.',
    fragrance: 'Parfumvrij',
    summary:
      'Paula’s Choice noemt drie mogelijkheden voor deze booster. Je kunt hem apart gebruiken of volgens de instructies van het merk mengen met je serum of nachtcrème.',
    tip: 'Zoek je een parfumvrije booster om door je nachtcrème te mengen? Paula’s Choice geeft hiervoor een gebruiksaanwijzing op de productpagina.',
    note: 'Gebruik de instructies van de betreffende booster. Dat je één product kunt mengen, geldt niet automatisch voor andere producten.',
    source: 'https://www.paulaschoice.nl/nl/hyaluronic-acid-booster/m7860.html',
  },
  {
    headline: 'Indeed Labs Hydraluron of een hyalurongel?',
    decision: 'Hydraluron Moisture Serum van Indeed Labs bevat een extract van rode alg. De Hyalurongel van MAUYI combineert natriumhyaluronaat met aloë vera en witte thee.',
    slug: 'indeed-labs', kind: 'serum',
    brand: 'Indeed Labs',
    product: 'Hydraluron Moisture Serum',
    type: 'Serum op waterbasis met Sodium Hyaluronate en een extract van rode alg.',
    fragrance: 'Parfumvrij',
    summary:
      'Indeed Labs beschrijft Hydraluron als een serum op waterbasis met hyaluronzuur en rode-algenextract. Het merk noemt de formule parfumvrij. Let bij het vergelijken op de precieze productnaam.',
    tip: 'Wie de textuur van een gel zoekt én parfum vermijdt, kan de Hydraluron Moisture Serum bekijken.',
    note: 'De vergelijking gaat over het serum. De producten met vergelijkbare namen uit de Hydraluron-lijn hebben elk een eigen etiket.',
    source: 'https://indeedlabs.com/products/hydraluron-moisture-serum',
  },
]

const brandQuestions: Record<string, SeoFaq> = {
  neutrogena: {
    id: 'vraag-neutrogena',
    q: 'Is Neutrogena een goed merk voor mijn routine?',
    a: 'Vergelijk het product dat je wilt vervangen. De Britse Hydro Boost Water Gel is een gelcrème met parfum. Zoek je juist een dun serum voor onder je crème, dan is dat een andere stap. Bekijk bij aankoop de ingrediënten van de versie die je voor je hebt.',
    link: ['Wat is het verschil tussen een serum en een crème?', '/hyaluronzuur-serum/serum-of-creme#vraag-serum-dagcreme'],
  },
  'la-roche-posay': {
    id: 'vraag-la-roche-posay',
    q: 'Is Hyalu B5 Suractivated Serum van La Roche-Posay parfumvrij?',
    a: 'Nee. Op de Nederlandse ingrediëntenlijst van Hyalu B5 Suractivated Serum staat PARFUM / FRAGRANCE. Controleer ook je eigen verpakking. Voor een parfumvrij alternatief kun je in de tabel filteren op ‘Alleen parfumvrij volgens het merk’.',
    link: ['Vergelijk formules en geur', '/hyaluronzuur-serum#vergelijken'],
  },
  'paulas-choice': {
    id: 'vraag-paulas-choice',
    q: 'Welk merk past beter bij mij dan Paula’s Choice?',
    a: 'Dat hangt af van de stap die je zoekt. Wil je een parfumvrije booster die door je nachtcrème mag, dan ligt de Hyaluronic Acid Booster voor de hand. Liever één product voor overdag? Vergelijk dan eens een dagcrème waar hyaluronzuur al in zit.',
    link: ['Hoe kies je tussen serum en crème?', '/hyaluronzuur-serum/serum-of-creme'],
  },
  'the-ordinary': {
    id: 'vraag-ordinary-b5',
    q: 'Welke versie van The Ordinary Hyaluronic Acid 2% + B5 vergelijk je?',
    a: 'Hier staat de formule met ceramiden. Je herkent deze aan de vermelding “with Ceramides”. Voor de Original Formulation geldt een andere ingrediëntenlijst. Kijk op de voorkant van je eigen flesje voor de versie.',
    link: ['Bekijk de andere formules', '/hyaluronzuur-serum#vergelijken'],
  },
}

const retinolProducts: SeoFaq = {
  id: 'vraag-paulas-retinol',
  q: 'Is de Hyaluronic Acid Booster hetzelfde als Paula’s Choice 1% Retinol?',
  a: 'Nee. Hier vergelijken we de Hyaluronic Acid Booster voor hydratatie. De namen 1% Retinol Booster en Clinical 1% Retinol Treatment horen bij twee andere producten van Paula’s Choice. Controleer de volledige naam op je verpakking als je de gebruiksaanwijzing opzoekt.',
  link: ['Wat is het verschil tussen retinol en hyaluronzuur?', '/hyaluronzuur-serum/met-retinol#vraag-retinol-hyaluronzuur'],
  sources: [
    ['Paula’s Choice 1% Retinol Booster', 'https://www.paulaschoice.nl/nl/1-procent-retinol-booster/m7870.html'],
    ['Paula’s Choice Clinical 1% Retinol Treatment', 'https://www.paulaschoice.nl/nl/clinical-retinol-treatment/m8010.html'],
  ],
}

export function questionsForBrand(slug: string): SeoFaq[] {
  const overview = brandQuestions[slug]
  if (!overview) return []
  return slug === 'paulas-choice' ? [overview, retinolProducts] : [overview]
}

export const hubFaq: SeoFaq[] = [
  {
    id: 'vraag-beste-hyaluronzuur-serum',
    q: 'Welk hyaluronzuurserum past het beste bij mijn routine?',
    a: 'Gebruik je al een fijne dagcrème? Kies dan een vloeibaar serum of een dunne gel voor eronder. Wil je één hydraterende stap, kijk dan bij de crèmes. Wil je een parfumvrij serum, vergelijk dan bijvoorbeeld CeraVe en Indeed Labs met het parfumfilter aan.',
    link: ['Filter op productsoort en parfum', '#vergelijken'],
  },
  {
    id: 'vraag-gelcreme-vergelijken',
    q: 'Waarom staat er ook een gelcrème in de vergelijking?',
    a: 'Een gelcrème en een gelserum kunnen erg op elkaar lijken in de verpakking. Bij gebruik is het verschil belangrijk. Een gelcrème gebruik je als crème, een serum komt er doorgaans onder.',
  },
  {
    id: 'vraag-hyaluron-etiket',
    q: 'Hoe herken ik hyaluronzuur op het etiket?',
    a: 'Kijk onder meer naar Hyaluronic Acid, Sodium Hyaluronate en Hydrolyzed Hyaluronic Acid.',
  },
  {
    id: 'vraag-serum-parfumvrij',
    q: 'Hoe vind ik een serum zonder parfum?',
    a: 'Gebruik het filter voor producten die het merk als parfumvrij beschrijft. Controleer ook het volledige etiket van je eigen uitvoering.',
  },
]

// Fixed publication dates shared by the article graph and the XML sitemap.
export function comparisonModified(path: string) {
  if (path === HUB_URL || path === HUB_URL + '/ochtend-of-avond' || path === HUB_URL + '/met-niacinamide' || competitors.some(c => path === '/alternatives/' + c.slug)) return '2026-12-22'
  if (path === HUB_URL + '/onder-make-up') return '2026-12-20'
  if (guides.some(g => path === HUB_URL + '/' + g.slug)) return '2026-12-19'
}

export function comparisonQuestions() {
  const searchable = (faq: SeoFaq[]) => faq.flatMap(({ q, id }) => id ? [{ q, id }] : [])
  return [
    { slug: 'hyaluronzuur-serum', title: 'Hyaluronzuur vergelijken', path: HUB_URL, questions: searchable(hubFaq) },
    ...guides.map(({ slug, metaTitle, faq }) => ({
      slug, title: metaTitle, path: HUB_URL + '/' + slug, questions: searchable(faq),
    })),
    ...competitors.map(({ slug, brand }) => ({
      slug, title: brand, path: '/alternatives/' + slug, questions: searchable(questionsForBrand(slug)),
    })),
  ].filter((item) => item.questions.length)
}

export const competitorBySlug = (slug: string) => competitors.find((c) => c.slug === slug)
export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug)
