import { pageMetadata } from '@/lib/site-metadata'
import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = pageMetadata('/press', 'MAUYI persinformatie en beeld aanvragen', 'Productgegevens en contact voor redactionele aanvragen over MAUYI.', '/jelly/flacon-en-doos.webp')
export default function Page() {
  return <Editorial category="Pers en contact" title="MAUYI voor" accent="de pers." intro="Productgegevens en contact voor redactionele aanvragen over MAUYI." image="/jelly/flacon-en-doos.webp" alt="Verpakkingsontwerp van het MAUYI Jelly Serum" next={{href:"/waarom-mauyi",label:"Lees over MAUYI"}}>
    <section><h2>Het product</h2><p>MAUYI Jelly Serum is een gelserum met hyaluronzuur, glycerine en Sodium PCA. De glazen flacon bevat 30 ml en de consumentenprijs is €52 inclusief bezorging in Nederland.</p></section>
    <section><h2>Beeld en persvragen</h2><p>Mail ons via <a className="underline" href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>. Vermeld je publicatie, de gewenste beelden en je deadline.</p></section>
    <ProductLink via="press"/>
  </Editorial>
}
