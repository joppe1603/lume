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

export type FaqItem = { q: string; a: string }
export type ComparisonLink = { text: string; href: string; label: string }

export type Section = {
  type: 'h2' | 'h3' | 'p' | 'ul' | 'callout' | 'cta' | 'faq' | 'comparison'
  content: string | string[] | FaqItem[] | ComparisonLink
}

const POSTS: JournalPost[] = [
  {
    slug: 'bakuchiol-vs-retinol',
    title: 'Bakuchiol of retinol? Wat is het verschil?',
    date: 'Juni 2026',
    dateISO: '2026-06-01',
    category: 'Ingrediënten',
    image: '/journal-serum.jpg',
    imageAlt: 'Bruin pipetflesje op een vierkant blok natuursteen naast een gedroogde grasspriet',
    excerpt:
      'Wat gebeurt er als je een crème met bakuchiol vergelijkt met een crème met retinol? In een onderzoek met 44 mensen bleek zelfs het aantal keren smeren te verschillen.',
    updatedISO: '2026-12-19',
    readTime: '2 min',
    sources: [
      {
        url: 'https://pubmed.ncbi.nlm.nih.gov/29947134/',
        label: 'Dhaliwal en collega’s over bakuchiol en retinol, British Journal of Dermatology',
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
        content: 'Wat onderzochten de wetenschappers?',
      },
      {
        type: 'p',
        content:
          'In een onderzoek van Dhaliwal en collega’s gebruikten 44 deelnemers twaalf weken lang een crème met bakuchiol of met retinol. De onderzoekers keken onder andere naar fijne lijntjes en pigmentatie.',
      },
      {
        type: 'p',
        content:
          'Beide crèmes bevatten 0,5% van het onderzochte ingrediënt. Er was wel een verschil in het gebruik. De bakuchiolgroep smeerde twee keer per dag, de retinolgroep één keer. In de retinolgroep kwamen schilfering en een prikkend gevoel vaker voor.',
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
            q: 'Is bakuchiol een vorm van retinol?',
            a: 'Nee. Het zijn verschillende stoffen. Op de ingrediëntenlijst heten ze Bakuchiol en Retinol.',
          },
          {
            q: 'Kan een plantaardig ingrediënt irriteren?',
            a: 'Ja. Ook bij een plantaardige stof kun je een reactie krijgen. Stop met het gebruik als je huid geïrriteerd raakt.',
          },
        ],
      },
    ],
    seo: {
      title: 'Bakuchiol vs. retinol in één onderzoek vergeleken',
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
    updatedISO: '2026-12-19',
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
            q: 'Hoort een serum altijd bij de basis?',
            a: 'Een serum is optioneel. Begin bij wat je met je huidige producten nog mist.',
          },
          {
            q: 'Wat als ik een product op recept gebruik?',
            a: 'Verander voorgeschreven verzorging in overleg met je arts of apotheker.',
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
    image: '/jelly/druppel.webp',
    imageAlt: 'Heldere druppel aan het uiteinde van een pipet boven een vingertop',
    excerpt:
      'Begin ’s avonds, bouw rustig op en volg de aanwijzingen op je eigen verpakking. De juiste frequentie hangt af van de formule en hoe je huid erop reageert.',
    updatedISO: '2026-12-19',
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
            q: 'Kan ik overdag een hydraterend serum gebruiken?',
            a: 'Dat kan een praktische manier zijn om producten te verdelen. Kies wat je huid verdraagt en houd de aanwijzingen op je retinol aan.',
          },
          {
            q: 'Zit er retinol in het Jelly Serum?',
            a: 'Het Jelly Serum bevat geen retinol. Je vindt de volledige ingrediëntenlijst op de ingrediëntenpagina.',
          },
        ],
      },
    ],
    seo: {
      title: 'Retinol voor beginners in je avondroutine',
      description:
        'Hoe vaak gebruik je retinol als beginner? Lees hoe je het etiket gebruikt, waarom je rustig opbouwt en wat je doet als je huid reageert.',
    },
  },
  {
    slug: 'huidbarriere-herstellen',
    title: 'Hoe help je je huidbarrière herstellen?',
    date: 'Mei 2026',
    dateISO: '2026-05-20',
    category: 'Huidverzorging',
    image: '/journal-barriere.jpg',
    imageAlt: 'Detail van een wang in zacht zijlicht',
    excerpt:
      'Begin bij het wassen. Gebruik lauw water, dep je gezicht droog en smeer een crème zonder parfum die je goed verdraagt. Ook de tijd die je onder de douche staat telt mee.',
    updatedISO: '2026-12-19',
    readTime: '2 min',
    sources: [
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
        content: 'De buitenste huidlaag',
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
        content: 'Wat gebeurt er aan de wastafel?',
      },
      {
        type: 'p',
        content:
          'Hoe heet staat de kraan? Hoeveel zeep of reiniger gebruik je? En hoe vaak was je je gezicht? Lang en heet douchen, veel zeep en droge lucht kunnen allemaal bijdragen aan een droge huid.',
      },
      {
        type: 'p',
        content:
          'Gebruik lauw water en een milde reiniger. Dep voorzichtig droog en smeer een crème of zalf die je goed verdraagt. Bij een droge huid adviseert Thuisarts een product zonder parfum.',
      },
      {
        type: 'h2',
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
          'Wil je bewust parfum vermijden, let dan op Parfum en Fragrance. Het Jelly Serum van MAUYI bevat parfum, alcohol en patchoeli-olie.',
      },
      {
        type: 'h2',
        content: 'Wanneer vraag je hulp?',
      },
      {
        type: 'p',
        content:
          'Houden je klachten aan, wordt het erger of krijg je last van pijnlijke kloven of ontstoken plekken? Bespreek het met je huisarts.',
      },
    ],
    seo: {
      title: 'Huidbarrière herstellen bij een droge huid',
      description:
        'Trekt je huid na het wassen? Lees hoe je milder reinigt, een crème zonder parfum herkent en wanneer je een droge huid met je huisarts bespreekt.',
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
      'Een hoog percentage valt op aan de voorkant van een flesje. Op de achterkant van je dagcrème kun je ontdekken dat je niacinamide al elke ochtend gebruikt.',
    updatedISO: '2026-12-19',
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
            q: 'Zijn niacinamide en hyaluronzuur hetzelfde?',
            a: 'Niacinamide is een vorm van vitamine B3. Hyaluronzuur is een vochtbinder. Je kunt beide namen op hetzelfde etiket tegenkomen.',
          },
          {
            q: 'Zit er niacinamide in Jelly Serum?',
            a: 'De ingrediëntenlijst van het Jelly Serum vermeldt geen niacinamide.',
          },
        ],
      },
    ],
    seo: {
      title: 'Wat zegt het percentage niacinamide in een serum?',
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
      'Vitamine C is een antioxidant. Kies je voor een serum in de ochtend, dan komt het meestal na het reinigen en vóór je crème en zonnebrand.',
    updatedISO: '2026-12-19',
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
            q: 'Moet vitamine C altijd in de ochtend?',
            a: 'Veel mensen kiezen voor de ochtend, maar de gebruiksaanwijzing van je eigen serum is leidend.',
          },
          {
            q: 'Kan mijn zonnebrand daarna achterwege blijven?',
            a: 'Nee. Vitamine C biedt geen bescherming met een SPF. Gebruik overdag een geschikte zonnebrand en breng die buiten regelmatig opnieuw aan.',
          },
        ],
      },
    ],
    seo: {
      title: 'Wat doet vitamine C-serum en wanneer gebruik je het?',
      description:
        'Waar past vitamine C-serum in je ochtendroutine? Lees over antioxidanten, de volgorde met crème en SPF en wat je doet als het serum verkleurt.',
    },
  },
  {
    slug: 'hyaluronzuur-serum-gids',
    title: 'Wat doet een serum met hyaluronzuur?',
    date: 'Juni 2026',
    dateISO: '2026-06-08',
    category: 'Ingrediënten',
    image: '/jelly/gel.webp',
    imageAlt: 'Transparante gel met ronde luchtbelletjes tegen een blauwe achtergrond',
    excerpt:
      'Hyaluronzuur bindt water. Een dun serum gebruik je meestal vóór je crème. Staat er al Sodium Hyaluronate op je potje? Dan kun je die extra stap vaak overslaan.',
    updatedISO: '2026-12-19',
    readTime: '2 min',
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
          'Hyaluronzuur kan water aan zich binden. Daarom wordt het gebruikt in gezichtsverzorging, vaak samen met andere vochtbinders zoals glycerine. Je komt dezelfde combinatie ook in crèmes tegen.',
      },
      {
        type: 'h2',
        content: 'Drie namen op het etiket',
      },
      {
        type: 'p',
        content:
          'Hyaluronic Acid is de Engelse naam voor hyaluronzuur. Sodium Hyaluronate is het natriumzout ervan. Hydrolyzed Hyaluronic Acid bestaat uit kleinere deeltjes. In het Jelly Serum vind je de laatste twee namen.',
      },
      {
        type: 'p',
        content:
          'Ook Sodium PCA en Glycerin staan op het doosje. Als je een flacon vergelijkt met een andere, loont het dus om de hele lijst te lezen.',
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
          text: 'Vergelijk je twee flacons met een andere inhoud? Vul de prijs, het aantal milliliters en de bezorgkosten in.',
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
            q: 'Hoe herken ik een serum zonder parfum?',
            a: 'Controleer de ingrediëntenlijst op Parfum en Fragrance. In onze vergelijking kun je de producten filteren die de fabrikant als parfumvrij beschrijft.',
          },
          {
            q: 'Is een dikke gel sterker dan een dun serum?',
            a: 'De dikte hangt onder andere af van verdikkers in de formule. Die vertelt je weinig over het gehalte aan hyaluronzuur.',
          },
        ],
      },
    ],
    seo: {
      title: 'Hoe gebruik je een serum met hyaluronzuur?',
      description:
        'Een serum met hyaluronzuur bindt vocht. Herken drie namen op het etiket en ontdek wanneer een losse gel iets toevoegt aan je gezichtscrème.',
    },
    featured: true,
  },
  {
    slug: 'huidverzorging-routine-ochtend-avond',
    title: 'Je skincare routine in de ochtend en avond',
    date: 'Juni 2026',
    dateISO: '2026-06-10',
    category: 'Routine',
    image: '/jelly/aanbrengen.webp',
    imageAlt: 'Vrouw brengt met twee vingertoppen verzorging aan op haar wang',
    excerpt:
      '’s Ochtends eindig je met zonnebrand vóór je make-up. ’s Avonds begin je met het verwijderen van beide. Dit zijn de stappen die je ertussen kunt zetten.',
    updatedISO: '2026-12-19',
    readTime: '2 min',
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
        content: 'Een ochtend met vier stappen',
      },
      {
        type: 'ul',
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
        content: 'Wanneer je ’s avonds thuiskomt',
      },
      {
        type: 'p',
        content:
          'Haal je make-up eraf en verwijder de zonnebrand van die dag. Na het reinigen kun je dezelfde gel gebruiken als in de ochtend. Breng je crème aan op de plekken die dat nodig hebben.',
      },
      {
        type: 'p',
        content:
          'Heb je na het reinigen liever alleen een volle crème op je gezicht, laat het serum dan voor de ochtend staan. Je hoeft geen tweede routine te kopen omdat het avond is.',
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
            q: 'Wat kan ik ’s ochtends overslaan als ik haast heb?',
            a: 'Gebruik het serum alleen in de avond als je overdag liever een kortere routine hebt.',
          },
          {
            q: 'Hoe lang wacht ik met mijn crème?',
            a: 'Wacht tot de gel niet meer over je gezicht schuift. Een vaste wachttijd is voor de Jelly Serum-routine niet nodig.',
          },
        ],
      },
    ],
    seo: {
      title: 'Skincare routine voor ochtend en avond in stappen',
      description:
        'Welke stappen horen bij de ochtend en wat doe je ’s avonds anders? Twee korte routines met reiniging, serum, crème, zonnebrand en make-up.',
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
    updatedISO: '2026-12-19',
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
            q: 'Kan ik de twee flacons mengen?',
            a: 'Breng de producten apart aan volgens hun eigen gebruiksaanwijzing. Het kan ook handig zijn om ze op verschillende momenten te gebruiken.',
          },
          {
            q: 'Hoe herken ik retinol in een crème?',
            a: 'Kijk naar Retinol in de ingrediëntenlijst. Twijfel je over verwante namen of een product op recept, laat het etiket dan aan je apotheker zien.',
          },
        ],
      },
    ],
    seo: {
      title: 'Welke volgorde kies je voor niacinamide en retinol?',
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
    updatedISO: '2026-12-19',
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
            q: 'Hoe lang blijft een vlek zichtbaar?',
            a: 'Dat verschilt. Een oppervlakkige verkleuring kan maanden nodig hebben om vanzelf te vervagen.',
          },
          {
            q: 'Helpt een hydraterend serum tegen pigment?',
            a: 'Een serum met vochtbinders is bedoeld voor hydratatie. Voor een specifieke verkleuring kan een arts beoordelen wat zinvol is.',
          },
        ],
      },
    ],
    seo: {
      title: 'Wat kun je doen aan pigmentvlekken na puistjes?',
      description:
        'Een puistje is weg, maar de verkleuring blijft. Lees hoe zo’n pigmentvlek ontstaat en wanneer je een plekje aan je huisarts laat zien.',
    },
  },
  {
    slug: 'retinol-bijwerkingen-gevoelige-huid',
    title: 'Je huid reageert op retinol. Wat nu?',
    date: 'Juni 2026',
    dateISO: '2026-06-18',
    category: 'Huidverzorging',
    image: '/journal-retinol-bijwerkingen.jpg',
    imageAlt: 'Witte tulp op licht linnen tegen een roze achtergrond',
    excerpt:
      'Een prikkend gevoel zegt weinig over het effect van retinol. Kijk terug naar de veranderingen in je routine en houd de verpakking bij de hand als je advies vraagt.',
    updatedISO: '2026-12-19',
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
            q: 'Moet een retinolproduct prikken?',
            a: 'Nee. Prikken is geen maat voor de werking van verzorging.',
          },
          {
            q: 'Kan een hydraterende gel de irritatie opheffen?',
            a: 'Reken daar niet op. Let bij een gevoelige huid ook op de andere ingrediënten. Jelly Serum bevat alcohol en parfum.',
          },
        ],
      },
    ],
    seo: {
      title: 'Bijwerkingen van retinol bij een gevoelige huid',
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
    updatedISO: '2026-12-19',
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
            q: 'Kan ik poriën helemaal laten verdwijnen?',
            a: 'Poriën horen bij de huid. Je kunt soms beïnvloeden hoe zichtbaar ze zijn, bijvoorbeeld door irritatie en verstopping te beperken.',
          },
          {
            q: 'Is uitknijpen een goed idee?',
            a: 'Daarmee kun je de huid beschadigen en irriteren. Vraag bij hardnekkige verstoppingen of acne advies aan je huisarts.',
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
    updatedISO: '2026-12-19',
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
          'Gebruik je een hydraterend serum zoals Jelly Serum, breng het dan aan vóór je crème. Met een dun laagje kun je goed voelen of er nog product op je huid ligt. Geef het even tijd voordat je verdergaat.',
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
            q: 'Is een toner verplicht?',
            a: 'Nee. Gebruik je er een die je prettig vindt, volg dan het etiket. Veel toners komen na de reiniging.',
          },
          {
            q: 'Wat als twee producten allebei een serum zijn?',
            a: 'Controleer voor beide de gebruiksaanwijzing. Je kunt ze ook verdelen over de ochtend en de avond.',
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
    updatedISO: '2026-12-19',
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
            q: 'Bevat Jelly Serum collageen?',
            a: 'Op het etiket van Jelly Serum staat geen collageen. De gel bevat vochtbinders zoals glycerine en hyaluronzuur.',
          },
          {
            q: 'Kan een serum aantonen dat mijn huid collageen aanmaakt?',
            a: 'Aan het gevoel na het aanbrengen kun je dit niet aflezen. Vraag bij een productclaim hoe het effect is onderzocht.',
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
    updatedISO: '2026-12-19',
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
            q: 'Is een hoger percentage altijd beter?',
            a: 'Het percentage alleen voorspelt niet hoe je huid erop reageert. Kijk ook naar de andere bestanddelen en de gebruiksaanwijzing.',
          },
          {
            q: 'Wat moet ik doen als een nieuw product irriteert?',
            a: 'Spoel het product voorzichtig af en gebruik het niet opnieuw. Neem bij een hevige of aanhoudende reactie contact op met je huisarts.',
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
    updatedISO: '2026-12-19',
    readTime: '2 min',
    sources: [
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
    ],
    seo: {
      title: 'Is bakuchiol veilig tijdens de zwangerschap?',
      description:
        'Er is weinig onderzoek naar bakuchiol tijdens de zwangerschap. Lees welke vragen je over je eigen product kunt bespreken met je zorgverlener.',
    },
  },
  {
    slug: 'wat-is-bakuchiol',
    title: 'Wat is bakuchiol en waarom zit het in een serum?',
    date: 'Juni 2026',
    dateISO: '2026-06-05',
    category: 'Ingrediënten',
    image: '/journal-wat-is-bakuchiol.jpg',
    imageAlt: 'Crème en goudkleurige vloeistof naast rode bessen en blaadjes',
    excerpt:
      'Bakuchiol is een plantaardig ingrediënt dat je in serums en crèmes tegenkomt. Je herkent het aan de naam Bakuchiol in de ingrediëntenlijst.',
    updatedISO: '2026-12-19',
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
            q: 'Is bakuchiol hetzelfde als vitamine A?',
            a: 'Bakuchiol is een andere stof. Retinol is een vorm van vitamine A.',
          },
          {
            q: 'Komt bakuchiol voor in Jelly Serum?',
            a: 'Op de ingrediëntenlijst van het Jelly Serum staat geen bakuchiol.',
          },
        ],
      },
    ],
    seo: {
      title: 'Wat is bakuchiol en hoe herken je het in een serum?',
      description:
        'Bakuchiol komt uit de babchi-plant. Lees hoe je het op een etiket vindt en waar je bij de keuze tussen een crème en een serum op let.',
    },
  },
  {
    slug: 'acne-littekens-verminderen',
    title: 'Kunnen littekens van acne verdwijnen?',
    date: 'Juni 2026',
    dateISO: '2026-06-02',
    category: 'Huidverzorging',
    image: '/journal-acne-littekens.jpg',
    imageAlt: 'Wang, neus en lippen in zijaanzicht',
    excerpt:
      'Een vlakke verkleuring kan na verloop van tijd vervagen. Bij een putje of verdikking is het oppervlak van de huid veranderd. Een arts kan beoordelen welke mogelijkheden er zijn.',
    updatedISO: '2026-12-19',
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
          'Het is verleidelijk om in een sterk vergrotende spiegel elk plekje na te lopen. Een foto in gewoon daglicht kan handiger zijn als je veranderingen over een langere tijd wilt bespreken.',
      },
      {
        type: 'h2',
        content: 'Wat kun je zelf doen?',
      },
      {
        type: 'p',
        content:
          'Ga voorzichtig met je huid om. Knijpen, krabben en hard scrubben kunnen voor meer beschadiging zorgen. Bescherm de huid tegen de zon en voorkom dat nieuwe puistjes ongemerkt blijven terugkomen.',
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
            q: 'Kan een hydraterend serum een putje opvullen?',
            a: 'Een hydraterend serum helpt vocht vast te houden aan het huidoppervlak. Voor een verandering in het reliëf van een litteken is een medische beoordeling zinvoller.',
          },
          {
            q: 'Is een vlek na een puistje altijd een litteken?',
            a: 'Nee. Een vlakke verkleuring na een ontsteking kan ook geleidelijk vervagen.',
          },
        ],
      },
    ],
    seo: {
      title: 'Kunnen littekens van acne verdwijnen?',
      description:
        'Een vlak vlekje na acne kan vervagen. Wat is het verschil met een putje of een verdikking? Lees wanneer het zinvol is je huisarts te raadplegen.',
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
    updatedISO: '2026-12-19',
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
            q: 'Wat als mijn verzorging gaat rollen?',
            a: 'Probeer wat minder gel of gebruik je serum in de avond. Bespaar niet op de hoeveelheid zonnebrand.',
          },
          {
            q: 'Heeft Jelly Serum een SPF?',
            a: 'Nee. Het Jelly Serum bevat geen zonbescherming.',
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
    title: 'Welke verzorging past bij een droge huid?',
    date: 'Juni 2026',
    dateISO: '2026-06-16',
    category: 'Routine',
    image: '/journal-droge-huid.jpg',
    imageAlt: 'Een veeg witte crème op de huid',
    excerpt:
      'Zet je crème naast de wastafel, zodat je hem meteen na het wassen kunt aanbrengen. Kijk daarna hoe je huid aanvoelt voor je een extra product toevoegt.',
    updatedISO: '2026-12-19',
    readTime: '2 min',
    sources: [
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
        content: 'Maak het wassen korter',
      },
      {
        type: 'p',
        content:
          'Heet water en veel zeep kunnen je huid droger maken. Douche kort met lauw water en kijk waar je echt een reiniger nodig hebt. Dep je gezicht met een zachte handdoek droog.',
      },
      {
        type: 'h2',
        content: 'Leg je crème naast de wastafel',
      },
      {
        type: 'p',
        content:
          'Door je crème direct na het wassen te gebruiken, help je het vocht in de huid vast te houden. Thuisarts adviseert bij een droge huid een vette crème of zalf zonder parfum. Welke textuur voor jou prettig is, kan per plek en per seizoen verschillen.',
      },
      {
        type: 'h2',
        content: 'Lees het etiket van je crème',
      },
      {
        type: 'p',
        content:
          'Veel crèmes combineren vochtbinders, zoals glycerine, met stoffen die verdamping helpen beperken. Een lotion is vaak vloeibaarder dan een crème. Een zalf is doorgaans vetter.',
      },
      {
        type: 'p',
        content:
          'Breng op je wangen gerust iets meer crème aan als die droger zijn dan je voorhoofd. Voelt een volle crème onder make-up te zwaar, gebruik die dan in de avond en kijk welke crème overdag past.',
      },
      {
        type: 'h2',
        content: 'Heb je een serum nodig?',
      },
      {
        type: 'p',
        content:
          'Probeer de basis eerst. Een serum met vochtbinders is een mogelijke extra stap. Wil je geurstoffen vermijden, let dan op Parfum en Fragrance op het etiket en kies voor een parfumvrije optie.',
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
            q: 'Kan ik ook in de zomer een droge huid hebben?',
            a: 'Ja. De lucht in huis, je manier van wassen en je verzorgingsproducten spelen ook een rol.',
          },
          {
            q: 'Is een crème met een fijne geur geschikt?',
            a: 'Bij een droge, snel reagerende huid is een parfumvrije crème een praktisch uitgangspunt. Kijk ook naar de ingrediënten die je al goed verdraagt.',
          },
        ],
      },
    ],
    seo: {
      title: 'Skincare voor een droge huid in eenvoudige stappen',
      description:
        'Een korte routine voor de droge huid. Lees hoe je wast, wanneer je crème aanbrengt en hoe je bepaalt of je nog een serum wilt gebruiken.',
    },
  },
]

export function getAllPosts(): JournalPost[] {
  return POSTS
}

export function getPost(slug: string): JournalPost | undefined {
  return POSTS.find((p) => p.slug === slug)
}

export function getFeaturedPost(): JournalPost {
  return POSTS.find((p) => p.featured) ?? POSTS[0]
}
