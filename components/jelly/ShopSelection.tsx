import Image from 'next/image'
import Link from 'next/link'
import { jellyOffer, selectionPath } from '@/lib/jelly'

const cards = [
  ['single', 'none', 'Jelly Serum', '30 ml', 'home-prijs'],
  ['duo', 'none', 'Duo', '2 × 30 ml · €47 per flacon', 'home-duo'],
  ['trio', 'none', 'Trio', '3 × 30 ml · €44 per flacon', 'home-trio'],
  ['single', 'both', 'Ochtendset', 'Reiniging, serum en crème', 'home-routine'],
] as const

export default function ShopSelection() {
  return (
    <section className="ma-shelf" id="jouw-routine" aria-labelledby="range-name">
      <h2 className="heading" id="range-name">
        Eén flacon of een set?
      </h2>
      <div id="samen">
        {cards.map(([pack, extras, title, subtitle, via]) => {
          const offer = jellyOffer(pack, extras)
          return (
            <Link key={via} href={selectionPath(pack, extras, via).split('#')[0]} className="ma-shelf-item">
              <figure>
                <Image src={offer.image} alt="" sizes="(max-width:760px) 46vw,23vw" fill />
                {offer.saving > 0 && <span>€{offer.saving} voordeel</span>}
              </figure>
              <div>
                <h3>{title}</h3>
                <span>€{offer.total}</span>
              </div>
              <p>{subtitle}</p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
