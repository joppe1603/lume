import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = pageMetadata('/waarom-mauyi', 'Over MAUYI en het Jelly Serum', 'MAUYI is een Nederlands huidverzorgingsmerk. Onze eerste uitgave is een licht gelserum voor wie één hydraterende stap wil toevoegen aan een bestaande routine.', '/jelly/campagne.webp')
export default function Page() {
  return <Editorial category="Over MAUYI" title="Verzorging voor" accent="elke dag." intro="MAUYI is een Nederlands huidverzorgingsmerk. Onze eerste uitgave is een licht gelserum voor wie één hydraterende stap wil toevoegen aan een bestaande routine." image="/jelly/campagne.webp" alt="Campagnebeeld van de MAUYI-flacon op een natte steen" next={{href:"/philosophy",label:"Lees over onze filosofie"}}>
    <section><h2>Waarom een gelserum?</h2><p>De lichte textuur laat zich verdelen vóór je dag- of nachtcrème. Zo kun je je vertrouwde producten blijven gebruiken.</p></section>
    <section><h2>Van formule tot flacon</h2><p>Het Jelly Serum wordt geproduceerd in Letland en komt in een glazen flacon van 30 ml. Je kunt het <Link href="/ingredients">etiket bekijken</Link> en lezen <Link href="/routine">hoe je de gel gebruikt</Link>.</p></section>
    <section><h2>De prijs op de productpagina</h2><p>Een flacon kost €52 inclusief btw en bezorging in Nederland. Je ziet bij het serum ook de actuele beschikbaarheid.</p></section>
    <ProductLink via="waarom-mauyi"/>
  </Editorial>
}
