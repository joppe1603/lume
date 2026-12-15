import Link from 'next/link'
import { Plus } from '@/components/mauyi/icons'
import Editorial from '@/components/jelly/Editorial'
import { pageMetadata } from '@/lib/site-metadata'

const description =
  'Vind antwoord op vragen over de ingrediënten, het gebruik, de prijs, bezorging en beschikbaarheid van het MAUYI Jelly Serum.'
export const metadata = pageMetadata('/faq', 'Veelgestelde vragen over het Jelly Serum', description)

const topics = [
  {
    title: 'Het serum',
    id: 'serum',
    questions: [
      {
        q: 'Welke ingrediënten geven het serum zijn geltextuur?',
        a: 'Cellulose Gum en Algin geven de formule structuur. Glycerine, Sodium PCA en twee vormen van hyaluronzuur helpen vocht vast te houden.',
        href: '/science',
        label: 'Lees over de geltextuur',
      },
      {
        q: 'Zit er parfum of alcohol in?',
        a: 'Ja. Op het etiket vind je Alcohol, Parfum/Fragrance en Pogostemon Cablin Oil (patchoeli-olie).',
        href: '/ingredients#inci',
        label: 'Bekijk de volledige ingrediëntenlijst',
      },
      {
        q: 'Wanneer gebruik ik het Jelly Serum?',
        a: 'Breng de gel aan na je reiniger en vóór je gezichtscrème. Je kunt dit in de ochtend of in de avond doen.',
        href: '/routine',
        label: 'Bekijk de stappen',
      },
    ],
  },
  {
    title: 'Prijs en bestellen',
    id: 'bestellen',
    questions: [
      {
        q: 'Wat kost een flacon?',
        a: 'Een glazen flacon van 30 ml kost €52, inclusief btw en standaardbezorging in Nederland.',
        href: '/products/jelly-serum',
        label: 'Bekijk het Jelly Serum',
      },
      {
        q: 'Kan ik het duo met iemand delen?',
        a: 'Ja. Je krijgt twee apart verpakte flacons van 30 ml op één Nederlands adres. Samen kosten ze €94, dus €47 per flacon. Eén persoon bestelt en betaalt voor het hele pakket.',
        href: '/products/jelly-serum?set=duo&via=faq',
        label: 'Bekijk het duo',
      },
      {
        q: 'Wat betaal ik voor drie serums?',
        a: 'Drie flacons van 30 ml kosten samen €132. Dat komt neer op €44 per stuk. Het hele pakket gaat naar één Nederlands adres.',
        href: '/products/jelly-serum?set=trio&via=faq',
        label: 'Bekijk het trio',
      },
      {
        q: 'Hoe werkt de set met reinigingsmelk en dagcrème?',
        a: 'Je begint met één, twee of drie serums. Je kunt één reinigingsmelk van 190 ml voor €26 en één dagcrème van 50 ml voor €36 toevoegen. Neem je beide, dan kosten ze samen €58. Met één serum kom je dan op €110.',
        href: '/products/jelly-serum?extra=both&via=faq',
        label: 'Bekijk de drie stappen',
      },
      {
        q: 'Wanneer kan ik bestellen?',
        a: 'Bij het serum zie je de actuele beschikbaarheid. Tijdens de voorbereiding kun je je inschrijven voor één e-mail zodra de verkoop begint.',
        href: '/products/jelly-serum#verkrijgbaar',
        label: 'Bekijk de beschikbaarheid',
      },
      {
        q: 'Hoe werkt de aanbetaling?',
        a: 'Je kunt de helft bij bestelling en de helft na levering betalen. Dat is twee keer €26 voor één flacon of twee keer €47 voor het duo. Je mag ook meteen het hele bedrag betalen.',
        href: '/voorwaarden',
        label: 'Lees de verkoopvoorwaarden',
      },
    ],
  },
  {
    title: 'Bezorging en service',
    id: 'service',
    questions: [
      {
        q: 'Hoe lang duurt de bezorging?',
        a: 'Na bijschrijving van je betaling en vrijgave bij de producent duren verwerking en bezorging doorgaans zes werkdagen. Je krijgt de verzendgegevens per e-mail.',
        href: '/retourbeleid#bezorging',
        label: 'Lees over bezorging',
      },
      {
        q: 'Hoe meld ik een retour aan?',
        a: 'Mail MAUYI binnen 14 dagen na ontvangst. Vermeld je naam en bestelnummer. We sturen je het retouradres en de instructies.',
        href: '/retourbeleid#retourneren',
        label: 'Bekijk de retourinstructies',
      },
    ],
  },
]

export default function FAQPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: topics.flatMap((topic) =>
      topic.questions.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    ),
  }
  return (
    <Editorial
      title="Veelgestelde vragen"
      intro="Kies een onderwerp of mail ons als je vraag er niet bij staat."
      actions={
        <nav className="story-nav" aria-label="Kies een onderwerp">
          {topics.map((topic) => (
            <a key={topic.id} href={'#' + topic.id}>
              {topic.title}
            </a>
          ))}
        </nav>
      }
      next={{ href: '/community', label: 'Stel je vraag aan MAUYI' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      {topics.map((topic) => (
        <section key={topic.id} id={topic.id}>
          <h2>{topic.title}</h2>
          <div className="accordions">
            {topic.questions.map(({ q, a, href, label }) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={19} />
                </summary>
                <p>{a}</p>
                <Link href={href}>{label}</Link>
              </details>
            ))}
          </div>
        </section>
      ))}
    </Editorial>
  )
}
