import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = { title: "Pers en contact", description: "Productgegevens en contact voor redactionele aanvragen over MAUYI.", alternates: { canonical: "https://mauyi.nl/press" } }
export default function Page() {
  return <Editorial category="Pers en contact" title="MAUYI voor" accent="de pers." intro="Productgegevens en contact voor redactionele aanvragen over MAUYI." image="/jelly/flacon-en-doos.webp" alt="Verpakkingsontwerp van het MAUYI Jelly Serum" next={{href:"/waarom-mauyi",label:"Lees over MAUYI"}}>
    <section><h2>Het product</h2><p>MAUYI Jelly Serum is een gelserum met hyaluronzuur, glycerine en Sodium PCA. De glazen flacon bevat 30 ml en de beoogde consumentenprijs is €52 inclusief bezorging in Nederland.</p></section>
    <section><h2>Beeld en persvragen</h2><p>Mail ons via <a className="underline" href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>. Vermeld bij een vraag over een bestelling ook je bestelnummer.</p></section>
    <ProductLink via="press"/>
  </Editorial>
}
