import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = { title: "De formule", description: "Hoe lees je de ingrediëntenlijst van het Jelly Serum? Begin bij de basis, de textuur en de stoffen die water helpen vasthouden.", alternates: { canonical: "https://mauyi.nl/science" } }
export default function Page() {
  return <Editorial category="De formule" title="Achter de" accent="geltextuur." intro="Hoe lees je de ingrediëntenlijst van het Jelly Serum? Begin bij de basis, de textuur en de stoffen die water helpen vasthouden." image="/editorial-texture.jpg" alt="Detail van een geltextuur" next={{href:"/ingredients",label:"Lees de volledige ingrediëntenlijst"}}>
    <section><h2>De basis</h2><p>Water staat als eerste op de lijst, gevolgd door alcohol, glycerine en Sodium PCA. De lijst geeft de ingrediënten weer. Exacte percentages zijn voor dit serum niet gepubliceerd.</p></section>
    <section><h2>Wat de gel vorm geeft</h2><p>Cellulose Gum en Algin dragen bij aan de consistentie. Hydrolyzed Hyaluronic Acid en Sodium Hyaluronate zijn de twee vormen van hyaluronzuur op het etiket.</p></section>
    <ProductLink via="science"/>
  </Editorial>
}
