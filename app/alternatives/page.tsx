import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = { title: "Keuzehulp", description: "Leg bij het vergelijken van serums de ingrediëntenlijst, inhoud en totaalprijs naast elkaar. Zo zie je wat voor jouw huid en budget relevant is.", alternates: { canonical: "https://mauyi.nl/alternatives" } }
export default function Page() {
  return <Editorial category="Keuzehulp" title="Welk serum past" accent="bij je routine?" intro="Leg bij het vergelijken van serums de ingrediëntenlijst, inhoud en totaalprijs naast elkaar. Zo zie je wat voor jouw huid en budget relevant is." image="/journal-serum.jpg" alt="Serumtextuur van dichtbij" next={{href:"/ingredients",label:"Bekijk de formule van MAUYI"}}>
    <section><h2>Begin bij het doel</h2><p>Zoek je een hydraterende stap, let dan op vochtbinders zoals glycerine en hyaluronzuur. Een retinolserum heeft een ander gebruiksdoel.</p></section>
    <section><h2>Let op geur en textuur</h2><p>Het Jelly Serum is een lichte gel en bevat parfum, alcohol en patchoeli-olie. Als je een van deze stoffen vermijdt, raadpleeg dan de volledige lijst voordat je kiest.</p></section>
    <section><h2>Vergelijk dezelfde hoeveelheid</h2><p>MAUYI kost €52 voor 30 ml met bezorging in Nederland. Kijk bij een ander serum ook naar de flaconinhoud en de verzendkosten.</p></section>
    <ProductLink via="alternatives"/>
  </Editorial>
}
