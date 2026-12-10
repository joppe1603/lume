'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

const views = [
  { src: '/jelly/hero.webp', label: 'Flacon en doos', alt: 'De MAUYI Jelly Serum pipetflacon naast het doosje op travertin' },
  { src: '/jelly/product.webp', label: 'Flacon', alt: 'De MAUYI Jelly Serum glazen pipetflacon van 30 ml in zonlicht' },
  { src: '/jelly/flacon-en-doos.webp', label: 'Verpakking', alt: 'De MAUYI-flacon en het doosje op een lichte achtergrond' },
  { src: '/jelly/achterzijde.webp', label: 'Achterzijde', alt: 'Achterkant van het MAUYI-doosje en de flacon met etiket' },
  { src: '/jelly/campagne.webp', label: 'Campagnebeeld', alt: 'Campagnebeeld van het Jelly Serum op een donkere steen' },
  { src: '/jelly/textuur.webp', label: 'Textuurbeeld', alt: 'Illustratief textuurbeeld van een pipet boven heldere gel' },
]

export default function ProductGallery() {
  const [active, setActive] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const view = views[active]
  return <section className="product-gallery" aria-label="Productbeelden">
    <button className={'product-gallery-stage' + (active === 2 || active === 3 ? ' packaging' : ' editorial')} onClick={() => dialog.current?.showModal()} aria-label={view.label+' vergroten'}>
      <Image key={view.src} src={view.src} alt={view.alt} fill sizes="(max-width: 760px) 100vw, 53vw" priority={active===0}/>
      <span className="product-gallery-zoom" aria-hidden="true">Vergroten</span>
    </button>
    <div className="product-gallery-choices" role="group" aria-label="Kies een beeld">
      {views.map((v, index) => <button key={v.src} aria-pressed={index===active} onClick={()=>setActive(index)} aria-label={v.label}><Image src={v.src} alt="" width={50} height={50} sizes="50px"/><span>{v.label}</span></button>)}
    </div>
    <dialog ref={dialog} className="product-gallery-dialog" aria-label={view.label} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      <button onClick={()=>dialog.current?.close()} autoFocus>Sluiten</button>
      <Image src={view.src} alt={view.alt} width={1200} height={1200} sizes="90vw"/>
    </dialog>
  </section>
}
