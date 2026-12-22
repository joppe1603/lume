import VraagAnker from '@/components/VraagAnker'
import styles from './keuze.module.css'
import { ingredientChoices } from '@/lib/collectie/ingredientkeuze'
import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial from '@/components/jelly/Editorial'
import LabelCheck from '@/components/mauyi/LabelCheck'

export const metadata = pageMetadata(
  '/ingredients',
  'Ingrediënten in cosmetica lezen en je INCI-lijst controleren',
  'Herken parfum, glycerine en hyaluronzuur op een etiket. Plak je ingrediëntenlijst in de etiketcheck en vergelijk verzorging voor huid en haar.',
  '/editorial-ingredienten.jpg',
)

export default function Page() {
  return (
    <Editorial
      title="Je etiket lezen"
      intro="Op een fles shampoo, crème of foundation staat de ingrediëntenlijst. Kijk verder dan de voorkant en zoek de namen die voor jou belangrijk zijn."
      image="/editorial-ingredienten.jpg"
      alt="Een pot crème en een flesje olie tussen bladeren en bessen"
      actions={
        <nav className="story-nav" aria-label="Naar de etiketcheck of uitleg">
          <a href="#etiketcheck">Check je etiket</a>
          <a href="#productkeuze">Zoek op ingrediënt</a>
          <a href="#inci">Wat is INCI?</a>
          <a href="#geur">Parfum herkennen</a>
        </nav>
      }
      next={{ href: '/science', label: 'Vergelijk formules en texturen' }}
    >
      <LabelCheck />
      <section id="productkeuze" className={styles.guide}>
        <h2>In welk product zit het?</h2>
        <p>Kies een ingrediënt en bekijk voorbeelden uit de collectie. De selectie is beperkt. Controleer bij een allergie altijd de volledige lijst op je verpakking.</p>
        <div>
          <VraagAnker article="ingredients" />
          {ingredientChoices.map(({ id, question, explanation, items }) => (
            <details key={id} id={id}>
              <summary>{question}</summary>
              <p>{explanation}</p>
              <ul>
                {items.map(item => (
                  <li key={item.href}><Link prefetch={false} href={item.href}>{item.name}</Link></li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
      <section id="inci">
        <h2>Wat betekent INCI?</h2>
        <p>INCI is de internationale naamgeving voor cosmetica-ingrediënten. De namen achter ‘Ingredients’ maken het makkelijker om etiketten van verschillende merken naast elkaar te leggen.</p>
        <p>De lijst begint met de ingrediënten waarvan bij het maken het meeste is toegevoegd. Onder 1% mag de volgorde afwijken. Je kunt uit de plek in de lijst dus geen exact percentage afleiden.</p>
        <a className="text-link" href="https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX%3A02009R1223-20260518">Lees artikel 19 over etiketten in de Europese cosmeticaverordening</a>
      </section>
      <section id="uitleg">
        <h2>Welke naam zoek je?</h2>
        <ul className="story-list">
          <li><Link href="/journal/hyaluronzuur-serum-gids">Hyaluronzuur<small>Zoek naar Hyaluronic Acid of het zout Sodium Hyaluronate.</small></Link></li>
          <li><Link href="/journal/niacinamide-serum-gids">Niacinamide<small>Op de lijst staat Niacinamide, een vorm van vitamine B3.</small></Link></li>
          <li><Link href="/journal/vitamine-c-serum-gids">Vitamine C<small>Ascorbic Acid is één van de namen. Afgeleide vormen hebben een andere naam.</small></Link></li>
          <li><Link href="/journal/bakuchiol-vs-retinol">Bakuchiol of retinol<small>Kijk of je Bakuchiol of Retinol ziet. Het zijn verschillende ingrediënten.</small></Link></li>
        </ul>
      </section>
      <section id="geur">
        <h2>Hoe herken je parfum?</h2>
        <p>Zoek naar Parfum of Fragrance. Geurstoffen zoals Limonene en Linalool kunnen ook apart op de lijst staan. Een korte ingrediëntenlijst bij een productfoto is geen volledig etiket.</p>
        <p>Vermijd je een bepaalde stof? Controleer de hele lijst op de verpakking van de uitvoering die je gebruikt. De etiketcheck herkent een beperkt aantal namen.</p>
        <p><Link className="text-link" href="/journal/parfumvrij-of-geurloos">Waarom ruikt een parfumvrije crème toch?</Link></p>
        <Link className="text-link" href="/shop/gezicht/zonder-parfum#vergelijken">Vergelijk drie gezichtscrèmes zonder parfum</Link>
      </section>
      <section id="routine-ingredienten">
        <h2>Zelf twee producten vergelijken</h2>
        <p>Leg twee etiketten naast elkaar en begin met één vraag. Zoek je een andere textuur voor je gezicht of wil je weten welke shampoo bij je haar past?</p>
        <ul className="story-list">
          <li><Link href="/shop/gezicht/gezichtscremes">Gezichtscrèmes vergelijken<small>Textuur, geur en verpakking</small></Link></li>
          <li><Link href="/shop/haar/shampoo">Shampoos vergelijken<small>Van krullen tot keratine</small></Link></li>
          <li><Link href="/shop/lichaam/bodycreme-en-olie">Lichaamsverzorging vergelijken<small>Serum, crème en olie</small></Link></li>
        </ul>
      </section>
    </Editorial>
  )
}
