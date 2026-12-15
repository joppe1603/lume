import Link from 'next/link'
import { pageMetadata } from '@/lib/site-metadata'
import Editorial from '@/components/jelly/Editorial'
import { Sun, Moon } from '@/components/mauyi/icons'

export const metadata = pageMetadata(
  '/routine',
  'Jelly Serum gebruiken in je ochtend- of avondroutine',
  'Wanneer gebruik je het Jelly Serum? Bekijk de volgorde met je reiniger, serum, crème en zonbescherming, voor de ochtend en avond.',
  '/jelly/aanbrengen.webp',
)

export default function Page() {
  return (
    <Editorial
      title="Na het reinigen, vóór je crème"
      intro="Een dun laagje Jelly Serum past tussen twee stappen die je waarschijnlijk al kent. Kies het moment waarop je er tijd voor hebt."
      image="/jelly/aanbrengen.webp"
      alt="Een vrouw verdeelt de gel met haar vingertoppen over haar wang"
      actions={
        <nav className="story-nav" aria-label="Kies je moment">
          <a href="#ochtend">In de ochtend</a>
          <a href="#avond">In de avond</a>
          <a href="#producten">Je producten kiezen</a>
          <a href="#etiket">Op het etiket</a>
        </nav>
      }
      product="routine"
      next={{ href: '/journal/huidverzorging-routine-ochtend-avond', label: 'Lees de routinegids' }}
    >
      <section id="ochtend">
        <h2>
          <Sun size={30} />
          In de ochtend
        </h2>
        <ol>
          <li>
            <strong>Reinig je gezicht.</strong> Gebruik je{' '}
            <Link href="/products/reinigingsmelk">reinigingsmelk</Link>, masseer die dan zachtjes in en spoel
            af. Dep je gezicht droog met een schone handdoek.
          </li>
          <li>
            <strong>Breng de gel aan.</strong> Druppel een beetje op je vingertoppen en verdeel een dun laagje
            over je voorhoofd, wangen en kin.
          </li>
          <li>
            <strong>
              Gebruik je <Link href="/products/dagcreme">dagcrème</Link>.
            </strong>{' '}
            Wacht even tot de gel zich heeft gezet als je crème eroverheen rolt.
          </li>
          <li>
            <strong>Sluit af met zonbescherming.</strong> Gebruik daarna eventueel je make-up.
          </li>
        </ol>
      </section>
      <section id="avond">
        <h2>
          <Moon size={30} />
          In de avond
        </h2>
        <ol>
          <li>
            <strong>Haal je make-up en zonnebrand eraf.</strong> Gebruik je vertrouwde reiniger.
          </li>
          <li>
            <strong>Verdeel de gel.</strong> Laat de pipet boven je vingertoppen hangen, zodat hij je huid
            niet raakt.
          </li>
          <li>
            <strong>Breng je crème aan.</strong> Je kunt dezelfde gezichtscrème gebruiken als overdag, als die
            geen zonnefilter bevat.
          </li>
        </ol>
      </section>
      <section>
        <h2>Gebruik je al een serum?</h2>
        <p>
          Kijk eens op het etiket. Staan daar glycerine of hyaluronzuur op en bevalt je serum goed? Dan heb je
          misschien al genoeg aan die ene flacon.
        </p>
        <p>
          Wil je wisselen omdat je een lichtere textuur zoekt? Vervang eerst alleen het serum. Zo voel je wat
          de gel doet onder je eigen crème.
        </p>
        <Link className="text-link" href="/serumtest?via=routine">
          Doe de serumtest
        </Link>
      </section>
      <section id="producten">
        <h2>Kies wat je mist</h2>
        <p>
          Met een eigen reiniger en crème is het serum van €52 genoeg. Zoek je ook een reiniger of dagcrème?
          Dan kun je je set zelf samenstellen.
        </p>
        <ul className="story-list">
          <li>
            <Link href="/products/jelly-serum?extra=milk&via=routine">
              Reinigingsmelk en Jelly Serum · €78<small>190 ml + 30 ml</small>
            </Link>
          </li>
          <li>
            <Link href="/products/jelly-serum?extra=cream&via=routine">
              Jelly Serum en dagcrème · €88<small>30 ml + 50 ml</small>
            </Link>
          </li>
          <li>
            <Link href="/products/jelly-serum?extra=both&via=routine">
              De complete routine · €110
              <small>Van elke stap één product. Je bespaart €4 op de twee aanvullingen.</small>
            </Link>
          </li>
        </ul>
        <p>Alle prijzen zijn inclusief bezorging in Nederland. De set bevat geen zonbescherming.</p>
      </section>
      <section id="etiket">
        <h2>Op het etiket</h2>
        <p>
          Glycerine, Sodium PCA en twee vormen van hyaluronzuur helpen vocht vast te houden. In het serum
          zitten ook alcohol, parfum en patchoeli-olie. De reinigingsmelk en de dagcrème bevatten eveneens
          parfum. Houd daar rekening mee als je geurstoffen vermijdt.
        </p>
        <Link className="text-link" href="/ingredients#inci">
          Bekijk de volledige ingrediëntenlijst
        </Link>
      </section>
    </Editorial>
  )
}
