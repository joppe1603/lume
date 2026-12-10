import Image from 'next/image'
import Link from 'next/link'

export function SerumFit() {
  return <section className="serum-fit" id="past-het" aria-labelledby="past-titel">
    <div><h2 id="past-titel">Voor wie is <i>de jelly?</i></h2>
      <p>Eerlijk over wat erin zit, zodat je weet of het bij je past.</p></div>
    <dl><div><dt>Je wilt een lichte laag onder je crème</dt><dd>Een waterige gel met glycerine, Sodium PCA en twee vormen hyaluronzuur. Dun aanbrengen op een schone huid, daarna je crème.</dd></div>
      <div><dt>Je houdt van een zachte geur</dt><dd>Parfum en patchoeli-olie geven de jelly een warme, subtiele geur. Vermijd je geurstoffen liever, dan past een parfumvrij serum beter bij je.</dd></div>
      <div><dt>Je wilt weten wat je smeert</dt><dd>De volledige ingrediëntenlijst staat hieronder. €52 voor 30 ml, inclusief btw en bezorging: afgerond €1,73 per ml.</dd></div>
    </dl>
  </section>
}

export function SerumRoutine() {
  return <section className="serum-routine" id="zo-gebruik-je-het" aria-labelledby="routine-title">
    <div className="serum-routine-photo"><Image src="/jelly/ritueel.webp" alt="Een dunne laag gezichtsverzorging aanbrengen op de wang" fill sizes="(max-width:760px) 100vw, 45vw"/></div>
    <div className="serum-routine-copy"><h2 id="routine-title">Tussen reiniging <i>en crème.</i></h2>
      <ol><li><strong>Reinig je gezicht.</strong> Begin met je gebruikelijke reiniger.</li><li><strong>Verdeel de gel.</strong> Breng met schone vingertoppen een dunne laag aan en verdeel die gelijkmatig.</li><li><strong>Breng je crème aan.</strong> Gebruik je het serum in de ochtend, sluit je routine dan af met zonbescherming.</li></ol>
      <Link href="/routine">Bekijk de ochtend- en avondroutine</Link></div>
  </section>
}
