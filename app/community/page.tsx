import Editorial, { ProductLink } from '@/components/jelly/Editorial'
export const metadata = { title: "Contact", description: "Een vraag over het serum of over de lancering? We horen graag van je.", alternates: { canonical: "https://mauyi.nl/community" } }
export default function Page() {
  return <Editorial category="Contact" title="In gesprek" accent="met MAUYI." intro="Een vraag over het serum of over de lancering? We horen graag van je." image="/journal-minimal.jpg" alt="Detail van een dagelijks verzorgingsritueel" next={{href:"/faq",label:"Bekijk veelgestelde vragen"}}>
    <section><h2>Een productvraag stellen</h2><p>Mail ons via <a className="underline" href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>. Vermeld bij een vraag over een bestelling ook je bestelnummer.</p></section>
    <section><h2>Bericht bij de lancering</h2><p>Op de productpagina kun je je inschrijven voor één e-mail zodra het serum beschikbaar is. Daar vind je ook de prijs, inhoud en betaalkeuzes.</p></section>
    <ProductLink via="community"/>
  </Editorial>
}
