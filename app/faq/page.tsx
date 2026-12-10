import Link from 'next/link'
import Editorial from '@/components/jelly/Editorial'
import { pageMetadata } from '@/lib/site-metadata'

const description = 'Vind antwoord op vragen over de ingrediënten, het gebruik, de prijs, bezorging en beschikbaarheid van het MAUYI Jelly Serum.'
export const metadata = pageMetadata('/faq', 'Veelgestelde vragen over het Jelly Serum', description, '/editorial-skin.jpg')

const topics = [
  { title: 'Het serum', id: 'serum', questions: [
    { q: 'Welke ingrediënten geven het serum zijn geltextuur?', a: 'Cellulose Gum en Algin geven de formule structuur. Glycerine, Sodium PCA en twee vormen van hyaluronzuur helpen vocht vast te houden.', href: '/science', label: 'Lees over de geltextuur' },
    { q: 'Zit er parfum of alcohol in?', a: 'Ja. Op het etiket vind je Alcohol, Parfum/Fragrance en Pogostemon Cablin Oil (patchoeli-olie).', href: '/ingredients#inci', label: 'Bekijk de volledige ingrediëntenlijst' },
    { q: 'Wanneer gebruik ik het Jelly Serum?', a: 'Breng de gel aan na je reiniger en vóór je gezichtscrème. Je kunt dit in de ochtend of in de avond doen.', href: '/routine', label: 'Bekijk de stappen' },
  ]},
  { title: 'Prijs en bestellen', id: 'bestellen', questions: [
    { q: 'Wat kost een flacon?', a: 'Een glazen flacon van 30 ml kost €52, inclusief btw en standaardbezorging in Nederland.', href: '/products/jelly-serum', label: 'Bekijk het Jelly Serum' },
    { q: 'Wanneer kan ik bestellen?', a: 'Bij het serum zie je de actuele beschikbaarheid. Tijdens de voorbereiding kun je je inschrijven voor één e-mail zodra de verkoop begint.', href: '/products/jelly-serum#verkrijgbaar', label: 'Bekijk de beschikbaarheid' },
    { q: 'Hoe werkt de aanbetaling?', a: 'Bij de start kun je €26 vooraf en €26 na levering betalen, of €52 ineens. In beide gevallen is de totaalprijs hetzelfde.', href: '/voorwaarden', label: 'Lees de verkoopvoorwaarden' },
  ]},
  { title: 'Bezorging en service', id: 'service', questions: [
    { q: 'Hoe lang duurt de bezorging?', a: 'Na bijschrijving van je betaling en vrijgave bij de producent duren verwerking en bezorging doorgaans zes werkdagen. Je krijgt de verzendgegevens per e-mail.', href: '/retourbeleid#bezorging', label: 'Lees over bezorging' },
    { q: 'Hoe meld ik een retour aan?', a: 'Mail MAUYI binnen 14 dagen na ontvangst. Vermeld je naam en bestelnummer. We sturen je het retouradres en de instructies.', href: '/retourbeleid#retourneren', label: 'Bekijk de retourinstructies' },
  ]},
]

export default function FAQPage() {
  return <Editorial category="Klantenservice" title="Veelgestelde" accent="vragen." intro="Van de ingrediënten op het etiket tot het pakket aan je deur."
    image="/editorial-skin.jpg" alt="Huid van dichtbij in zacht daglicht" next={{href:'/community',label:'Stel je vraag aan MAUYI'}}>
    <nav className="ma-story-jumps" aria-label="Kies een onderwerp">{topics.map(topic => <a key={topic.id} href={'#'+topic.id}>{topic.title}</a>)}</nav>
    {topics.map(topic => <section key={topic.id} id={topic.id}><h2>{topic.title}</h2>
      {topic.questions.map(({q,a,href,label}) => <details key={q}><summary>{q}</summary><p>{a} <Link href={href}>{label} →</Link></p></details>)}
    </section>)}
  </Editorial>
}
