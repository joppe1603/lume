import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial from '@/components/jelly/Editorial'

export const metadata = pageMetadata(
  '/science',
  'Zo krijgt het Jelly Serum zijn geltextuur',
  'Van water tot een druppel die op je vingertop blijft liggen. Lees over cellulosegom, algin en de vochtbinders in het Jelly Serum.',
  '/jelly/gel.webp',
)

export default function Page() {
  return (
    <Editorial
      title="Hoe wordt water een gel?"
      intro="Houd de pipet boven je hand. De druppel rekt even uit voordat hij valt. Dat is het werk van twee ingrediënten die je midden op het etiket vindt."
      image="/jelly/gel.webp"
      alt="De doorschijnende gel in een dunne streek"
      actions={
        <Link className="text-link" href="/ingredients#inci">
          Bekijk de ingrediëntenlijst
        </Link>
      }
      product="science"
      next={{ href: '/routine', label: 'Zo breng je de gel aan' }}
    >
      <section>
        <h2>De basis</h2>
        <p>
          Water staat als eerste op de lijst, gevolgd door alcohol, glycerine en Sodium PCA. In die vloeibare
          basis zijn andere ingrediënten opgelost of verdeeld.
        </p>
      </section>
      <section>
        <h2>De vorm van een druppel</h2>
        <p>
          Cellulosegom en algin verdikken de vloeistof. Op het etiket staan ze als Cellulose Gum en Algin.
          Druk je de druppel tussen je vingers, dan kun je hem uitspreiden tot een dun laagje.
        </p>
        <p>
          Hoe dik een gel is, vertelt je weinig over de hoeveelheid hyaluronzuur. De precieze percentages
          staan niet op het etiket.
        </p>
      </section>
      <section>
        <h2>Wat bindt het vocht?</h2>
        <p>
          Glycerine en Sodium PCA helpen water vast te houden. Verderop in de lijst staan nog twee
          vochtbinders, Hydrolyzed Hyaluronic Acid en Sodium Hyaluronate. Dit zijn de twee vormen van
          hyaluronzuur in het serum.
        </p>
        <Link className="text-link" href="/journal/hyaluronzuur-serum-gids">
          Lees meer over hyaluronzuur
        </Link>
      </section>
    </Editorial>
  )
}
