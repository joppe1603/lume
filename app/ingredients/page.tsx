import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import LabelCheck from '@/components/mauyi/LabelCheck'
import Editorial from '@/components/jelly/Editorial'
import { JELLY_INCI } from '@/lib/jelly'
import { Plus } from '@/components/mauyi/icons'

export const metadata = pageMetadata(
  '/ingredients',
  'Ingrediënten Jelly Serum en INCI-check voor je etiket',
  'Plak de INCI-lijst van je crème of serum en herken hyaluronzuur, parfum en glycerine. Bekijk ook de ingrediënten van MAUYI Jelly Serum.',
  '/jelly/druppel.webp',
)

const groups = [
  [
    'Glycerin en Sodium PCA',
    'Glycerine en Sodium PCA zijn vochtbinders. Ze helpen de bovenste laag van je huid water vast te houden.',
  ],
  [
    'Hydrolyzed Hyaluronic Acid en Sodium Hyaluronate',
    'Twee vormen van hyaluronzuur. De eerste is opgesplitst in kleinere deeltjes, de tweede is het natriumzout van hyaluronzuur. Beide binden water.',
  ],
  [
    'Cellulose Gum en Algin',
    'Deze twee ingrediënten maken de waterige basis dikker. Daardoor blijft de gel even als een druppel op je vingertop liggen.',
  ],
  [
    'Aqua/Water en Alcohol',
    'Water vormt de basis van de gel. Alcohol staat als tweede op het etiket. Het kan in verzorgingsproducten onder meer als oplosmiddel dienen.',
  ],
  [
    'Parfum/Fragrance en Pogostemon Cablin Oil',
    'De gel bevat parfum en patchoeli-olie. Die laatste herken je aan de botanische naam Pogostemon Cablin Oil. Kies een parfumvrije optie als je geurstoffen wilt vermijden.',
  ],
  [
    'Lactobacillus Ferment Lysate',
    'Dit ingrediënt is afkomstig van een fermentatie met melkzuurbacteriën. De naam verwijst naar de bestanddelen van die bacteriën.',
  ],
  [
    'Sodium Phytate, Potassium Sorbate en Sodium Benzoate',
    'Sodium Phytate bindt metaalionen. Potassium Sorbate en Sodium Benzoate zijn conserveermiddelen die de formule helpen beschermen tegen bederf.',
  ],
]

export default function Page() {
  return (
    <Editorial
      title="Wat zit er in de flacon?"
      intro="Veertien ingrediënten geven het Jelly Serum zijn textuur, geur en hydraterende werking. Hier lees je wat de namen op het doosje betekenen."
      image="/jelly/druppel.webp"
      alt="Een druppel gel aan het uiteinde van een pipet"
      actions={
        <nav className="story-nav" aria-label="Op deze pagina">
          <a href="#etiketcheck">Check je eigen etiket</a>
          <a href="#uitleg">Uitleg per ingrediënt</a>
          <a href="#inci">Volledige INCI-lijst</a>
        </nav>
      }
      product="ingredients"
      next={{ href: '/science', label: 'Hoe ontstaat de gel?' }}
    >
      <LabelCheck />
      <section id="uitleg">
        <h2>Van glycerine tot patchoeli</h2>
        <div className="accordions">
          {groups.map(([name, text]) => (
            <details key={name}>
              <summary>
                {name}
                <Plus size={19} />
              </summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="inci">
        <h2>De volledige INCI-lijst</h2>
        <p lang="en">{JELLY_INCI}.</p>
        <p>
          INCI is de internationale naamgeving voor cosmetica-ingrediënten. De volgorde hierboven volgt het
          etiket van het Jelly Serum. Controleer bij ontvangst ook het doosje van je eigen flacon.
        </p>
        <Link className="text-link" href="/products/jelly-serum?via=ingredients#formule">
          Bekijk de verpakking en de formule
        </Link>
      </section>
      <section id="routine-ingredienten">
        <h2>De andere twee formules</h2>
        <p>
          De reinigingsmelk bevat onder meer zonnebloemolie en sheaboter. De dagcrème bevat onder andere aloë
          vera en bisabolol. Ook deze twee producten bevatten parfum.
        </p>
        <Link className="text-link" href="/products/reinigingsmelk#ingredienten">
          Ingrediënten van de reinigingsmelk
        </Link>
        <Link className="text-link" href="/products/dagcreme#ingredienten">
          Ingrediënten van de dagcrème
        </Link>
      </section>
      <section id="geur">
        <h2>Gebruik je liever parfumvrij?</h2>
        <p>
          In dit serum zitten parfum en patchoeli-olie. In de vergelijking kun je per product zien wat er op
          het etiket staat.
        </p>
        <Link className="text-link" href="/hyaluronzuur-serum#vergelijken">
          Vergelijk serums op geur en textuur
        </Link>
      </section>
    </Editorial>
  )
}
