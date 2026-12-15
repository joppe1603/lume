import { collectionPreview } from '@/lib/collectie'
import { jellyOffer } from '@/lib/jelly'
import { merchant, returnNotice, shippingText } from '@/lib/merchant'

type Question = { q: string; a: string; href: string; label: string }
type Topic = { id: string; title: string; nav: string; questions: Question[] }

const collectionQuestions: Question[] = [
  {
    q: 'Hoe vergelijk ik twee producten?',
    a: 'Kies in twee productgidsen je uitvoering en tik op ‘Bewaar als favoriet’. Open het hartje bovenaan om ze naast elkaar te zien. Je kunt ook twee tinten van hetzelfde product vergelijken.',
    href: '/shop',
    label: 'Bekijk de collectie',
  },
  {
    q: 'Wat is het verschil tussen reinigingsmelk en reinigingsolie?',
    a: 'Verdeel de melk met je vingertoppen en spoel je gezicht af. De reinigingsolie masseer je eerst in. Voeg daarna een beetje water toe tot de olie melkachtig wordt en spoel af.',
    href: '/routine/reinigen',
    label: 'Vergelijk gezichtsreinigers',
  },
  {
    q: 'In welke volgorde verzorg ik mijn krullen?',
    a: 'Begin met shampoo bij je hoofdhuid. Verdeel daarna je conditioner of masker over de lengtes en punten. Gebruik je een krullenmist? Die komt als laatste, op vochtig haar.',
    href: '/routine/krullen',
    label: 'Bekijk de stappen voor krullen',
  },
  {
    q: 'Kies ik na het douchen een bodycrème of een olie?',
    a: 'Met crème kun je makkelijk wat extra aanbrengen op drogere plekken, zoals je schenen. Wrijf voor een dun laagje olie eerst een paar druppels tussen je handen. Geef de olie even tijd om in te trekken voor je je aankleedt.',
    href: '/routine/lichaam',
    label: 'Vergelijk verzorging voor je lichaam',
  },
  {
    q: 'Heb ik bij foundation en concealer hetzelfde kleurnummer?',
    a: 'Een nummer kan per product verschillen. Vergelijk ook de ondertoon, bijvoorbeeld warm of neutraal. De kleur op je scherm kan afwijken. Test een tint waar mogelijk bij daglicht op de overgang van je kaak naar je hals.',
    href: '/routine/tint-kiezen',
    label: 'Lees de gids voor je tint',
  },
  {
    q: 'Welk cadeau past als ik iemands huidtype niet ken?',
    a: 'Denk aan wat diegene graag doet. Voor een badliefhebber kun je verschillende bruisballen vergelijken. Voor iemand die van een bloemige geur in huis houdt, kun je kijken naar een kaars met heide of veldbloemen.',
    href: '/routine/cadeau',
    label: 'Bekijk cadeau-ideeën',
  },
  {
    q: 'Hoe vind ik de grote verpakking van een mini?',
    a: 'Open de mini en volg de link naar het grote formaat. Daar kun je de inhoud en de ingrediënten naast die van de mini leggen.',
    href: '/shop/minis',
    label: 'Bekijk de mini’s',
  },
]

const ingredients: Question = {
  q: 'Waar kan ik controleren of een product parfum bevat?',
  a: 'Zoek op het volledige etiket naar Parfum of Fragrance. Sommige productgidsen tonen alleen een selectie van de ingrediënten. Geef bij twijfel de productnaam en de variant door, dan kijken we met je mee.',
  href: '/community',
  label: 'Vraag naar de ingrediënten',
}

export function helpTopics(sales: boolean): Topic[] {
  const withMilk = jellyOffer('single', 'milk').total
  const withCream = jellyOffer('single', 'cream').total
  const together = jellyOffer('single', 'both').total
  return [
    {
      id: 'producten',
      title: 'Producten kiezen',
      nav: 'Producten',
      questions: [...(collectionPreview ? collectionQuestions : []), ingredients],
    },
    {
      id: 'bestellen',
      title: 'Bestellen en betalen',
      nav: 'Bestellen',
      questions: [
        sales
          ? {
              q: 'Hoe kan ik betalen?',
              a: 'Je kunt het hele bedrag direct met iDEAL betalen of achteraf via Billink. Billink beoordeelt je aanvraag. Bij akkoord krijg je bij verzending een factuur die je binnen 14 dagen betaalt.',
              href: '/voorwaarden',
              label: 'Lees de betaalvoorwaarden',
            }
          : {
              q: 'Kan ik al bestellen?',
              a: 'De kassa is nog gesloten. Je kunt de collectie bekijken en je keuze bewaren. Je betaalt niets en er wordt niets verzonden.',
              href: '/shop',
              label: 'Bekijk de collectie',
            },
        ...(collectionPreview
          ? [
              {
                q: 'Waarom zie ik bij sommige producten geen prijs?',
                a: 'Een productgids zonder prijs laat een ontwerp zien. Je kunt de varianten en het gebruik vergelijken. Dit product is nog niet te bestellen en de verpakking kan nog veranderen.',
                href: '/keuzehulp',
                label: 'Vind een product',
              },
            ]
          : []),
        {
          q: 'Kan ik de reinigingsmelk of dagcrème los kiezen?',
          a:
            'Beide zijn alleen onderdeel van een set. Met één Jelly Serum kost de set met reinigingsmelk €' +
            withMilk +
            ', die met dagcrème €' +
            withCream +
            '. Alle drie samen kosten €' +
            together +
            ', inclusief btw en standaardbezorging in Nederland.',
          href: '/routine/ochtend#ochtendset',
          label: 'Stel je set samen',
        },
        {
          q: 'Waar vind ik mijn bewaarde set terug?',
          a: 'Open de homepage in dezelfde browser op hetzelfde apparaat. Je keuze voor het serum en eventuele extra’s blijft daar 30 dagen staan, tenzij je die eerder verwijdert of je browsergegevens wist. Bewaren verplicht je nergens toe.',
          href: '/',
          label: 'Ga naar de homepage',
        },
      ],
    },
    {
      id: 'service',
      title: 'Bezorging',
      nav: 'Bezorging',
      questions: [
        {
          q: sales ? 'Wanneer komt mijn pakket?' : 'Hoe werkt bezorgen zodra ik kan bestellen?',
          a: 'Standaardbezorging is inbegrepen. ' + shippingText,
          href: '/retourbeleid#bezorging',
          label: 'Lees over bezorging',
        },
        {
          q: 'Wat als mijn pakket te laat is of er iets ontbreekt?',
          a:
            'Mail ' +
            merchant.contact +
            ' met je bestelnummer en wat er aan de hand is. Clamz is de verkoper en zoekt het voor je uit. Je hoeft zelf geen contact op te nemen met de vervoerder.',
          href: '/community#verkoper',
          label: 'Bekijk de contactgegevens',
        },
        {
          q: 'Mijn product is beschadigd of verkeerd geleverd. Wat nu?',
          a: 'Meld het bij Clamz. Een foto kan helpen, maar is niet verplicht. We zorgen voor een kosteloze oplossing en betalen de noodzakelijke retourkosten. Je wettelijke garantie geldt ook na de bedenktijd.',
          href: '/community',
          label: 'Meld een probleem',
        },
      ],
    },
    {
      id: 'retour',
      title: 'Retour en terugbetaling',
      nav: 'Retour',
      questions: [
        {
          q: 'Hoe meld ik een retour aan?',
          a: 'Laat ons weten dat je van de koop afziet. Een reden is niet nodig. Je kunt dit al vóór ontvangst melden. Vanaf de dag na ontvangst van het laatste product heb je 14 dagen bedenktijd. Stuur je retour binnen 14 dagen na je melding op.',
          href: '/herroepen',
          label: 'Aankoop herroepen',
        },
        {
          q: 'Waar stuur ik het pakket heen en wie betaalt de porto?',
          a:
            returnNotice +
            ' Bij een gewone retour betaal je zelf de verzendkosten als we dat vooraf duidelijk hebben gemeld. Bewaar het verzendbewijs.',
          href: '/retourbeleid#terugbetaling',
          label: 'Bekijk de retourinstructies',
        },
        {
          q: 'Mag ik het doosje openen?',
          a: 'Ja. Je mag een product bekijken zoals in de winkel. Voor verder gebruik kunnen we aantoonbare waardevermindering rekenen als je daar vooraf goed over bent geïnformeerd.',
          href: '/retourbeleid#retourneren',
          label: 'Lees over je bedenktijd',
        },
        {
          q: 'Wanneer krijg ik mijn geld terug?',
          a: 'We betalen binnen 14 dagen na je melding terug. Als je het pakket zelf terugstuurt, mogen we wachten tot het binnen is of je laat zien dat het is verzonden. Wat het eerst gebeurt, telt.',
          href: '/retourbeleid#terugbetaling',
          label: 'Lees over terugbetaling en deelretouren',
        },
      ],
    },
  ]
}
