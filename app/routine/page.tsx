import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial, { ProductLink } from '@/components/jelly/Editorial'

export const metadata = pageMetadata('/routine', 'Jelly Serum gebruiken in je ochtend- of avondroutine', 'De volgorde van reinigen, serum en crème, met een voorbeeld voor de ochtend en avond en de ingrediënten op het etiket.', '/jelly/ritueel.webp')

export default function Page() {
  return <Editorial category="De routine" title="Na je reiniger," accent="vóór je crème." intro="Je kunt het Jelly Serum tussen twee vertrouwde producten gebruiken. Kies het moment dat je routine het makkelijkst maakt." image="/jelly/ritueel.webp" alt="Gezichtsverzorging aanbrengen op de wang" next={{href:'/journal/huidverzorging-routine-ochtend-avond',label:'Lees de volledige routinegids'}}>
    <nav className="ma-story-jumps" aria-label="Kies je moment"><a href="#ochtend">Mijn ochtendroutine</a><a href="#avond">Mijn avondroutine</a><a href="#etiket">Het etiket</a></nav>
    <section id="ochtend"><h2>Op de badkamerplank in de ochtend</h2><p>Begin met een schone huid. Verdeel het Jelly Serum met je vingertoppen over je gezicht, breng daarna je dagcrème aan en eindig met je zonbescherming.</p><p>Gebruik je al een hydraterend serum? Kijk eerst welke stap je wilt vervangen. Je kunt je eigen reiniger en crème blijven gebruiken.</p></section>
    <section id="avond"><h2>Een korte avondroutine</h2><p>Verwijder make-up en reinig je gezicht zoals je gewend bent. Breng een dunne laag jelly aan en sluit af met je gezichtscrème.</p><p>De gel vormt de lichte stap tussen het reinigen en de crème. Als je een eenvoudige routine wilt houden, kies dan één moment van de dag waarop deze stap goed uitkomt.</p></section>
    <section id="etiket"><h2>Past de formule op jouw plank?</h2><p>Glycerine, Sodium PCA en twee vormen van hyaluronzuur helpen vocht vast te houden. Het serum bevat ook alcohol en parfum. Kies je doorgaans alleen geurvrije verzorging, neem dat mee bij je keuze.</p><Link className="ma-story-link" href="/ingredients#inci">Bekijk de volledige ingrediëntenlijst</Link></section>
    <ProductLink via="routine"/>
  </Editorial>
}
