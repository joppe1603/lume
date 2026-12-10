import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = { title:'Veelgestelde vragen over het Jelly Serum', alternates:{canonical:'https://mauyi.nl/faq'} }
const questions = [
  ['Hoeveel kost het Jelly Serum?', 'Een glazen flacon van 30 ml kost €52 inclusief btw en bezorging in Nederland.'],
  ['Wanneer kan ik bestellen?', 'De productpagina toont de actuele beschikbaarheid. Tijdens de voorbereiding kun je daar je e-mailadres achterlaten voor één bericht bij de start van de verkoop.'],
  ['Hoe gebruik ik het?', 'Breng de gel aan op een schone huid en gebruik daarna je gezichtscrème. Je kunt deze stap in je ochtend- of avondroutine opnemen.'],
  ['Bevat het parfum of alcohol?', 'Ja. Alcohol, Parfum/Fragrance en Pogostemon Cablin Oil staan op de ingrediëntenlijst. Je vindt de hele lijst bij Ingrediënten.'],
  ['Hoe kan ik betalen?', 'Bij de start van de verkoop kun je kiezen tussen €26 vooraf en €26 na levering, of €52 ineens. Tijdens de testfase worden betalingen gesimuleerd.'],
  ['Waar wordt het serum gemaakt?', 'Het Jelly Serum wordt geproduceerd in Letland.'],
  ['Hoe bereik ik MAUYI?', 'Mail naar hallo@mauyi.nl. Vermeld voor een vraag over een bestelling ook het bestelnummer.'],
]
export default function FAQ() {
  return <Editorial category="Klantenservice" title="Veelgestelde" accent="vragen." intro="Over het serum, je routine en bestellen bij MAUYI." image="/editorial-texture.jpg" alt="Detail van een verzorgingstextuur" next={{href:'/routine',label:'Bekijk de routine'}}>
    {questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    <ProductLink via="faq"/>
  </Editorial>
}
