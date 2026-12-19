import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial from '@/components/jelly/Editorial'

export const metadata = pageMetadata(
  '/science',
  'Gel, serum, crème of olie? Texturen in verzorging vergelijken',
  'Hoe voelt een gel of olie en welke laag komt eerst? Vergelijk gezichtsverzorging, bodycrème, reinigers en haarverzorging op textuur en gebruik.',
  '/editorial-texture.jpg',
)

export default function Page() {
  return (
    <Editorial
      title="Wat voel je op je huid?"
      intro="Een serum kan bijna zo dun zijn als water, maar ook aanvoelen als olie. De textuur helpt je kiezen hoeveel je aanbrengt en welke stap daarna komt."
      image="/editorial-texture.jpg"
      alt="Een druppel olie valt uit een pipet"
      actions={
        <nav className="story-nav" aria-label="Vergelijk op gebruik">
          <a href="#gezicht">Gezicht</a>
          <a href="#reinigen">Reinigen</a>
          <a href="#lichaam">Lichaam</a>
          <a href="#haar">Haar</a>
        </nav>
      }
      next={{ href: '/ingredients#etiketcheck', label: 'Lees je eigen etiket' }}
    >
      <section id="gezicht">
        <h2>Komt een serum altijd vóór de crème?</h2>
        <p>Een dun, waterig serum gebruik je meestal op een schone huid, vóór je crème. Een olieserum kan juist de laatste stap zijn. Kijk voor de volgorde op de flacon.</p>
        <ul className="story-list">
          <li><Link href="/products/hydraterend-serum">Een vloeibaar serum<small>Met betaïne en een vorm van hyaluronzuur</small></Link></li>
          <li><Link href="/products/hyaluron-gel">Een dunne gel<small>Met aloë vera, salie en witte thee</small></Link></li>
          <li><Link href="/routine/serum-of-olie">Een olieserum of gezichtsolie<small>Bekijk wanneer je welke aanbrengt</small></Link></li>
        </ul>
      </section>
      <section id="reinigen">
        <h2>Waarom wordt reinigingsolie wit?</h2>
        <p>Bij een reinigingsolie die je met water afspoelt, kunnen olie en water zich tijdens het masseren mengen tot een melkachtige vloeistof. Breng de olie eerst aan, voeg dan water toe en spoel zorgvuldig af.</p>
        <Link className="text-link" href="/routine/reinigen">Vergelijk olie, melk en schuim</Link>
      </section>
      <section id="lichaam">
        <h2>Bodycrème of olie na het douchen?</h2>
        <p>Een crème kun je plaatselijk verdelen, bijvoorbeeld over je schenen. Voor een dun laagje glans kun je een paar druppels olie tussen je handpalmen opwarmen. Laat de olie even intrekken voor je je aankleedt.</p>
        <Link className="text-link" href="/shop/lichaam/bodycreme-en-olie">Vergelijk lichaamsverzorging</Link>
      </section>
      <section id="haar">
        <h2>Een masker uitspoelen of laten zitten?</h2>
        <p>Dat hangt af van de gebruiksaanwijzing. Een dikke textuur vertelt je niet of het product in je haar mag blijven. Bij een product met meerdere toepassingen kan de hoeveelheid per toepassing verschillen.</p>
        <Link className="text-link" href="/products/krullenverzorging-3-in-1">Bekijk de drie manieren om krullen te verzorgen</Link>
      </section>
    </Editorial>
  )
}
