import Link from 'next/link'
import Editorial from '@/components/jelly/Editorial'
import { pageMetadata } from '@/lib/site-metadata'

const description = 'Een vraag over het Jelly Serum of hulp bij een levering? Hier vind je het e-mailadres van MAUYI en de informatie over bezorging en retourneren.'
export const metadata = pageMetadata('/community', 'Contact met MAUYI', description, '/editorial-skin.jpg')

export default function ContactPage() {
  return <Editorial category="Klantenservice" title="Contact met" accent="MAUYI." intro="Twijfel je over een ingrediënt of heb je een vraag over je bestelling? Mail ons gerust."
    image="/editorial-skin.jpg" alt="Huid in zacht daglicht" next={{href:'/faq',label:'Bekijk alle veelgestelde vragen'}}>
    <section><h2>Stuur ons een e-mail</h2><p>Je bereikt ons op <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>. Gaat het over een bestelling? Vermeld je bestelnummer, zodat we die kunnen terugvinden.</p></section>
    <section><h2>Hulp bij je levering</h2><p>Wil je weten wanneer je pakket komt, een beschadiging melden of je flacon terugsturen? Op één pagina lees je welke stappen je kunt nemen.</p><Link className="ma-story-link" href="/retourbeleid">Naar verzending en retourneren →</Link></section>
    <section><h2>Een vraag over de formule?</h2><p>Op de ingrediëntenpagina staat de volledige lijst, met uitleg over de geur en de geltextuur.</p><Link className="ma-story-link" href="/ingredients">Lees het etiket →</Link></section>
  </Editorial>
}
