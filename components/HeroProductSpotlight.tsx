import Image from 'next/image'
import Link from 'next/link'
import { JELLY_URL } from '@/lib/jelly'
export default function HeroProductSpotlight() {
  return <section className="bg-white"><div className="mx-auto max-w-7xl grid lg:grid-cols-[46%_54%]">
    <div className="relative min-h-[260px] lg:min-h-[530px] overflow-hidden"><Image src="/editorial-skin.jpg" alt="Detail van de huid op een wang in daglicht" fill className="object-cover" sizes="(max-width:1023px) 100vw,46vw"/></div>
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-20"><p className="section-label">De formule</p><h2 className="ma-title">Wat maakt dit een <em>jelly?</em></h2>
      <p className="ma-body">De gel dankt zijn textuur aan algin en cellulosegom. In die lichte basis combineert MAUYI drie soorten ingrediënten.</p>
      <dl className="ma-ingredient-list"><div><dt>Hyaluronzuur</dt><dd>Twee vormen helpen vocht vast te houden.</dd></div><div><dt>Sodium PCA &amp; glycerine</dt><dd>Vochtbinders voor de dagelijkse verzorging.</dd></div><div><dt>Fermentlysaat</dt><dd>Op het etiket vind je dit als Lactobacillus Ferment Lysate.</dd></div></dl>
      <Link href="/ingredients" className="ma-textlink">Bekijk de volledige formule →</Link></div></div></section>
}
export function HomeRoutine() {
  return <section className="ma-routine"><div><p className="section-label">De dagelijkse routine</p><h2 className="ma-title">Na het reinigen.<br/><em>Vóór je crème.</em></h2><p className="ma-body">Geef het serum een vaste plek tussen je reiniger en je gezichtscrème. In onze routinegids lees je hoe je die stappen combineert.</p><Link className="ma-textlink" href="/routine">Ontdek de routine →</Link></div><Link href={JELLY_URL+'?via=homepage'} className="ma-product-card"><Image src="/jelly/flacon-en-doos.webp" alt="MAUYI Jelly Serum in de glazen flacon" width={88} height={125}/><div><span className="section-label">Gezichtsserum</span><h3>MAUYI Jelly Serum</h3><p>30 ml · €52</p></div><b aria-hidden="true">↗</b></Link></section>
}
