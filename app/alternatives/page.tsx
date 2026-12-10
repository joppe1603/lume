import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = pageMetadata('/alternatives', 'Welk hydraterend serum past bij je routine?', 'Leg bij het vergelijken van serums de ingrediëntenlijst, inhoud en totaalprijs naast elkaar. Zo zie je wat voor jouw huid en budget relevant is.', '/journal-droge-huid.jpg')
export default function Page() {
  return <Editorial category="Keuzehulp" title="Welk serum past" accent="bij je routine?" intro="Leg bij het vergelijken van serums de ingrediëntenlijst, inhoud en totaalprijs naast elkaar. Zo zie je wat voor jouw huid en budget relevant is." image="/journal-droge-huid.jpg" alt="Een streep crème op de huid" next={{href:"/ingredients",label:"Bekijk de formule van MAUYI"}}>
    <section><h2>Begin bij het doel</h2><p>Zoek je een hydraterende stap, let dan op vochtbinders zoals glycerine en hyaluronzuur. Een retinolserum heeft een ander gebruiksdoel.</p></section>
    <section><h2>Let op geur en textuur</h2><p>Het Jelly Serum is een lichte gel en bevat parfum, alcohol en patchoeli-olie. Als je een van deze stoffen vermijdt, bekijk dan de <Link href="/ingredients#inci">ingrediëntenlijst</Link> voordat je kiest.</p></section>
    <section><h2>Vergelijk dezelfde hoeveelheid</h2><p>MAUYI kost €52 voor 30 ml met bezorging in Nederland. Kijk bij een ander serum ook naar de flaconinhoud en de verzendkosten.</p></section>
    <ProductLink via="alternatives"/>
  </Editorial>
}
