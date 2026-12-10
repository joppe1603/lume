import { pageMetadata } from '@/lib/site-metadata'
import Editorial, { ProductLink } from '@/components/jelly/Editorial'
import { JELLY_INCI } from '@/lib/jelly'
export const metadata = pageMetadata('/ingredients', 'Ingrediënten van het Jelly Serum en de volledige INCI-lijst', 'De textuur, de vochtbinders en de geur van het Jelly Serum, uitgelegd aan de hand van de ingrediëntenlijst.', '/editorial-texture.jpg')
export default function Page() {
  return <Editorial category="De ingrediënten" title="Wat zit er" accent="in de flacon?" intro="De textuur, de vochtbinders en de geur van het Jelly Serum, uitgelegd aan de hand van de ingrediëntenlijst." image="/jelly/textuur.webp" alt="Redactioneel detail van een pipet en heldere gel" next={{href:"/journal/hyaluronzuur-serum-gids",label:"Lees de gids over hyaluronzuur"}}>
    <section><h2>Glycerine en Sodium PCA</h2><p>Deze vochtbindende ingrediënten helpen water vast te houden in de bovenste huidlaag. Op het etiket vind je ze als Glycerin en Sodium PCA.</p></section>
    <section><h2>Twee vormen van hyaluronzuur</h2><p>Hydrolyzed Hyaluronic Acid en Sodium Hyaluronate zijn de twee vormen in deze formule. Samen met de andere vochtbinders geven ze het serum zijn hydraterende karakter.</p></section>
    <section><h2>Geltextuur en geur</h2><p>Cellulose Gum en Algin geven de formule structuur. Je vindt ook Lactobacillus Ferment Lysate op het etiket. De formule bevat alcohol, parfum en patchoeli-olie.</p></section>
    <section id="inci"><h2>De volledige ingrediëntenlijst</h2><p>{JELLY_INCI}.</p><p>Vermijd je parfum? Let dan ook op de vermelding van patchoeli-olie aan het eind van het etiket.</p></section>
    <ProductLink via="ingredients"/>
  </Editorial>
}
