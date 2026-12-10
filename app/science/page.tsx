import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = pageMetadata('/science', 'De formule en geltextuur van het Jelly Serum', 'Hoe lees je de ingrediëntenlijst van het Jelly Serum? Begin bij de basis, de textuur en de stoffen die water helpen vasthouden.', '/editorial-texture.jpg')
export default function Page() {
  return <Editorial category="De formule" title="Achter de" accent="geltextuur." intro="Hoe lees je de ingrediëntenlijst van het Jelly Serum? Begin bij de basis, de textuur en de stoffen die water helpen vasthouden." image="/jelly/textuur.webp" alt="Redactioneel detail van een pipet en heldere gel" next={{href:"/ingredients",label:"Lees de volledige ingrediëntenlijst"}}>
    <section><h2>De basis</h2><p>Water staat als eerste op de lijst, gevolgd door alcohol, glycerine en Sodium PCA. Op het etiket staat hun naam. De producent publiceert geen percentages voor deze formule.</p></section>
    <section><h2>Wat de gel vorm geeft</h2><p>Cellulose Gum en Algin dragen bij aan de consistentie. Hydrolyzed Hyaluronic Acid en Sodium Hyaluronate zijn de twee vormen van hyaluronzuur op het etiket. In het Journal lees je <Link href="/journal/hyaluronzuur-serum-gids">wat hyaluronzuur doet</Link>.</p></section>
    <ProductLink via="science"/>
  </Editorial>
}
