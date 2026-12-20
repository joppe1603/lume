import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial from '@/components/jelly/Editorial'

export const metadata = pageMetadata(
  '/routine',
  'Verzorgingsroutine voor gezicht, haar, lichaam en make-up',
  'Wat gebruik je eerst? Stel je ochtend- of avondroutine samen, kies de volgorde voor krullen of vergelijk make-up, bodycrème en olie.',
  '/collectie/ritueel.webp',
)

const routes = [
  ['ochtend', 'Wat komt eerst, serum of crème?', 'Een dun, waterig serum komt doorgaans na het reinigen en vóór de crème. Gebruik je geen serum, dan kun je na het reinigen meteen je crème aanbrengen. Overdag komt zonbescherming vóór make-up.', [
    ['/routine/ochtend', 'Bekijk de ochtendroutine', 'Van reiniger tot dagcrème'],
    ['/routine/serum-of-olie', 'Gebruik je een olie?', 'Wanneer je een olie of olieserum aanbrengt'],
  ]],
  ['avond', 'Je gezicht reinigen in de avond', 'Kijk eerst wat je wilt verwijderen. Voor oogmake-up kun je een geschikte remover gebruiken. Kies daarna een reiniger die prettig aanvoelt en spoel die af volgens het etiket.', [
    ['/routine/avond', 'Make-up verwijderen', 'Ogen, lippen en de rest van je gezicht'],
    ['/routine/creme-kiezen', 'Een crème kiezen', 'Vergelijk een lichte en een rijke textuur'],
  ]],
  ['haar', 'Wat gebruik je na shampoo?', 'Verdeel een uitspoelbare conditioner vooral door de lengtes en punten. Spoel uit. Een leave-in of een mist blijft juist in je haar. Kijk per product of je het op droog of vochtig haar gebruikt.', [
    ['/routine/krullen', 'Krullen wassen en stylen', 'Shampoo, verzorging en mist'],
    ['/routine/hoofdhuid', 'Aandacht voor je hoofdhuid', 'Kies tussen een shampoo en aanvullende verzorging'],
    ['/routine/haar-wassen', 'Kies je wasroutine', 'Van shampoo tot styling'],
    ['/journal/leave-in-of-conditioner', 'Conditioner of leave-in?', 'Wat je uitspoelt en wat in je haar blijft'],
  ]],
  ['producten', 'Na het douchen', 'Kies de textuur die je graag gebruikt. Een crème verdeel je makkelijk over droge plekken. Een paar druppels olie geven juist glans. Je hoeft ze niet allebei te gebruiken.', [
    ['/routine/lichaam', 'Serum, crème of olie?', 'Vergelijk de texturen voor je lichaam'],
    ['/routine/douche-en-baard', 'Je doucheproducten kiezen', 'Van geur tot gebruik'],
  ]],
  ['make-up', 'Hoe vind je een passende tint?', 'Begin bij de ondertoon van je huid en vergelijk bij daglicht. Dezelfde kleurnaam kan op een tube foundation een ander nummer hebben dan op een concealer.', [
    ['/routine/tint-kiezen', 'Vergelijk de tinten', 'Concealer, foundation en CC-stick'],
    ['/routine/lippen-en-ogen', 'Kies een accent', 'Lippen en ogen'],
  ]],
] as const

export default function Page() {
  return (
    <Editorial
      title="Je routine, stap voor stap"
      intro="Begin bij het moment waarop je iets wilt veranderen. Een andere reiniger, een lichtere crème of meer tijd voor je krullen."
      image="/collectie/ritueel.webp"
      alt="De texturen van huidverzorging, badproducten en make-up"
      actions={
        <nav className="story-nav" aria-label="Kies je moment">
          <a href="#ochtend">Ochtend</a>
          <a href="#avond">Avond</a>
          <a href="#haar">Haar</a>
          <a href="#producten">Lichaam</a>
          <a href="#make-up">Make-up</a>
          <Link href="/routine/duos">Bekijk duo’s</Link>
        </nav>
      }
      next={{ href: '/keuzehulp', label: 'Vind een product dat bij je past' }}
    >
      {routes.map(([id, title, copy, links]) => (
        <section id={id} key={id}>
          <h2>{title}</h2>
          <p>{copy}</p>
          <ul className="story-list">
            {links.map(([href, label, detail]) => (
              <li key={href}><Link href={href}>{label}<small>{detail}</small></Link></li>
            ))}
          </ul>
        </section>
      ))}
      <section id="etiket">
        <h2>Wat staat er op je etiket?</h2>
        <p>Op de verpakking lees je of je iets moet uitspoelen en hoe vaak je het kunt gebruiken. Wil je weten hoe je parfum, glycerine of een vorm van hyaluronzuur herkent?</p>
        <Link className="text-link" href="/ingredients#etiketcheck">Controleer de ingrediëntenlijst</Link>
      </section>
    </Editorial>
  )
}
