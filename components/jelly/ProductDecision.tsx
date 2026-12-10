import Image from 'next/image'
import Link from 'next/link'

export function SerumFit() {
  return <section className="serum-fit" id="past-het" aria-labelledby="past-titel">
    <div><h2 id="past-titel">Past deze gel <i>bij je?</i></h2>
      <p>Begin bij wat je al gebruikt en wat je op een etiket zoekt.</p></div>
    <dl><div><dt>Je wilt een lichte laag onder je crème</dt><dd>De jelly is een waterige gel met glycerine en hyaluronzuur. Breng een dunne laag aan op een schone huid en verdeel daarna je crème.</dd></div>
      <div><dt>Je kiest bewust voor parfumvrij</dt><dd>Op dit etiket staan parfum en patchoeli-olie. Als je geurstoffen vermijdt, sluit een parfumvrij serum beter aan op je voorkeur.</dd></div>
      <div><dt>Je vergelijkt de prijs per flacon</dt><dd>Een flacon bevat 30 ml en kost €52 inclusief btw en bezorging in Nederland. Dat is afgerond €1,73 per ml.</dd></div>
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
