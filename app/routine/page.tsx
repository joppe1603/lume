import { pageMetadata } from '@/lib/site-metadata'
import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = pageMetadata('/routine', 'Jelly Serum gebruiken in je ochtend- of avondroutine', 'Een lichte gel past tussen je reiniger en je crème. Zo gebruik je het Jelly Serum met de producten die al in je badkamer staan.', '/journal-routine.jpg')
export default function Page() {
  return <Editorial category="De routine" title="Een plek voor" accent="je serum." intro="Een lichte gel past tussen je reiniger en je crème. Zo gebruik je het Jelly Serum met de producten die al in je badkamer staan." image="/journal-routine.jpg" alt="Huidverzorgingsflacons in het ochtendlicht" next={{href:"/journal/huidverzorging-routine-ochtend-avond",label:"Lees de ochtend- en avondgids"}}>
    <section><h2>Op een schone huid</h2><p>Reinig je gezicht zoals je gewend bent. Verdeel het Jelly Serum daarna in een dunne laag over je huid.</p></section>
    <section><h2>Vóór je crème</h2><p>De gel is de lichtste laag van deze routine. Verdeel eerst het serum en breng daarna je vertrouwde gezichtscrème aan.</p></section>
    <section><h2>In de ochtend of de avond</h2><p>In de ochtend sluit je af met je zonbescherming. Gebruik je het serum liever in de avond, dan kun je na je crème afronden.</p></section>
    <ProductLink via="routine"/>
  </Editorial>
}
