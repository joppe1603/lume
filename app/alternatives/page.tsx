import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import { competitors, HUB_URL } from '@/lib/seo-pages'
import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = pageMetadata('/alternatives', 'Welk hydraterend serum past bij je routine?', 'Leg bij het vergelijken van serums de ingrediëntenlijst, inhoud en totaalprijs naast elkaar. Zo zie je wat voor jouw huid en budget relevant is.', '/jelly/textuur.webp')
export default function Page() {
  return <Editorial category="Keuzehulp" title="Welk serum past" accent="bij je routine?" intro="Leg bij het vergelijken van serums de ingrediëntenlijst, inhoud en totaalprijs naast elkaar. Zo zie je wat voor jouw huid en budget relevant is." image="/jelly/textuur.webp" alt="Een pipet boven heldere gel" next={{href:"/ingredients",label:"Bekijk de formule van MAUYI"}}>
    <section><h2>Begin bij het doel</h2><p>Zoek je een hydraterende stap, let dan op vochtbinders zoals glycerine en hyaluronzuur. Een retinolserum heeft een ander gebruiksdoel.</p></section>
    <section><h2>Let op geur en textuur</h2><p>Het Jelly Serum is een lichte gel en bevat parfum, alcohol en patchoeli-olie. Als je een van deze stoffen vermijdt, bekijk dan de <Link href="/ingredients#inci">ingrediëntenlijst</Link> voordat je kiest.</p></section>
    <section><h2>Vergelijk dezelfde hoeveelheid</h2><p>MAUYI kost €52 voor 30 ml met bezorging in Nederland. Kijk bij een ander serum ook naar de flaconinhoud en de verzendkosten.</p></section>
    <section><h2>Lees de prijs inclusief bezorging</h2><p>Deel de totaalprijs van een bestelling door het aantal milliliters. Voor het Jelly Serum is dat €52 gedeeld door 30, afgerond €1,73 per ml. Gebruik diezelfde berekening bij een andere flacon, inclusief eventuele verzendkosten.</p></section>
    <section><h2>Vergelijk het etiket met je eigen voorkeur</h2><p>Wil je een gel met vochtbinders, zoek dan op het etiket naar Glycerin, Sodium PCA en Sodium Hyaluronate. Kies je juist geurvrij, kijk dan ook naar Parfum/Fragrance. Op de productpagina van MAUYI kun je de achterzijde van de verpakking bekijken.</p><Link className="ma-story-link" href="/products/jelly-serum?via=alternatives#formule">Bekijk de formule en de verpakkingsinformatie</Link></section>
    <section><h2>Vergelijk per merk</h2><ul>{competitors.map(c=><li key={c.slug}><Link className="ma-story-link" href={'/alternatives/'+c.slug}>{c.brand} {c.product} of het Jelly Serum</Link></li>)}</ul>
      <p>Alles op één pagina: <Link className="ma-story-link" href={HUB_URL}>hyaluronzuur-serums vergeleken</Link>, of doe de <Link className="ma-story-link" href="/serumtest?via=alternatives">serumtest</Link>.</p></section>
    <ProductLink via="alternatives"/>
  </Editorial>
}
