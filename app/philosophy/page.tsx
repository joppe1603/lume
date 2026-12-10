import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = { title: "Onze filosofie", description: "Een routine moet passen op je badkamerplank en in je ochtend. Bij MAUYI begint een product bij de plaats die het daar krijgt.", alternates: { canonical: "https://mauyi.nl/philosophy" } }
export default function Page() {
  return <Editorial category="Onze filosofie" title="Ruimte voor" accent="eenvoud." intro="Een routine moet passen op je badkamerplank en in je ochtend. Bij MAUYI begint een product bij de plaats die het daar krijgt." image="/editorial-avond.jpg" alt="Een rustig moment in de avond" next={{href:"/ingredients",label:"Bekijk de ingrediënten"}}>
    <section><h2>Eén gerichte toevoeging</h2><p>Onze eerste uitgave is een serum voor dagelijkse hydratatie. Reinig, breng de gel aan en gebruik je eigen crème.</p></section>
    <section><h2>Weten wat je kiest</h2><p>Geur speelt mee in hoe een product aanvoelt. Daarom noemen we op de productpagina ook parfum en alcohol en kun je de hele ingrediëntenlijst lezen.</p></section>
    <section><h2>Verder lezen wanneer je wilt</h2><p>In het Journal vind je langere gidsen over huidverzorging. Op de productpagina vind je de gegevens die je nodig hebt om een flacon te kiezen.</p></section>
    <ProductLink via="philosophy"/>
  </Editorial>
}
