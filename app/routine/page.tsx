import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = { title: "De routine", description: "Een lichte gel past tussen je reiniger en je crème. Zo gebruik je het Jelly Serum met de producten die al in je badkamer staan.", alternates: { canonical: "https://mauyi.nl/routine" } }
export default function Page() {
  return <Editorial category="De routine" title="Een plek voor" accent="je serum." intro="Een lichte gel past tussen je reiniger en je crème. Zo gebruik je het Jelly Serum met de producten die al in je badkamer staan." image="/journal-routine.jpg" alt="De dagelijkse huidverzorgingsroutine" next={{href:"/journal/huidverzorging-routine-ochtend-avond",label:"Lees de ochtend- en avondgids"}}>
    <section><h2>Op een schone huid</h2><p>Reinig je gezicht zoals je gewend bent. Breng het Jelly Serum daarna gelijkmatig aan op je huid.</p></section>
    <section><h2>Vóór je crème</h2><p>De gel is de lichtste laag van deze routine. Verdeel eerst het serum en breng daarna je vertrouwde gezichtscrème aan.</p></section>
    <section><h2>In de ochtend of de avond</h2><p>In de ochtend sluit je af met je zonbescherming. Gebruik je het serum liever in de avond, dan kun je na je crème afronden.</p></section>
    <ProductLink via="routine"/>
  </Editorial>
}
