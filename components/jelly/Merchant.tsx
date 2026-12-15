import { merchant, returnNotice } from '@/lib/merchant'
import Link from 'next/link'

export function Seller({ privacy = false }: { privacy?: boolean }) {
  return (
    <>
      <p>
        {merchant.owner} handelt onder de naam {merchant.trader} (eenmanszaak).{' '}
        {privacy
          ? 'Clamz bepaalt voor welke doelen en op welke manier de winkel persoonsgegevens gebruikt.'
          : 'Je koopt bij Clamz. MAUYI is het merk op de verpakking.'}
      </p>
      <p>
        Je kunt ons voor vragen of klachten bereiken op ons vestigingsadres aan {merchant.location},
        Nederland.
        <br />
        KVK {merchant.kvk} · btw-id {merchant.vat}
      </p>
      <p>
        Mail <a href={'mailto:' + merchant.contact}>{merchant.contact}</a> of{' '}
        <a href={'mailto:' + merchant.email}>{merchant.email}</a>. Je kunt ook bellen naar{' '}
        <a href={merchant.dial}>{merchant.phone}</a>.
      </p>
    </>
  )
}

export function WithdrawalRights() {
  return (
    <>
      <p>
        {returnNotice} Stuur niets naar de fabrikant in Letland. Verstuur het pakket uiterlijk 14 dagen na je
        melding en bewaar het verzendbewijs. Je hoeft geen toestemming of retournummer af te wachten.
      </p>
      <p>
        Bij een gewone retour betaal je de directe portokosten van je eigen vervoerder tegen het geldende
        tarief, als dit vóór aankoop duidelijk is gemeld. Als wij dat niet vooraf hebben gemeld, betalen wij.
        Bij een verkeerde levering of gebrek betalen wij altijd de noodzakelijke retourkosten.
      </p>
      <p>
        Bekijk het product zoals je dat in een winkel zou doen. Voor verder gebruik kunnen wij alleen
        aantoonbare waardevermindering rekenen als je daar vooraf goed over bent geïnformeerd. Alleen het
        openen van de kartonnen doos doet je bedenktijd niet vervallen. Voor deze producten passen wij geen
        uitzondering wegens hygiëne toe.
      </p>
      <p>
        Bij herroeping van de hele bestelling krijg je alle ontvangen bedragen inclusief eventuele
        standaardbezorgkosten terug. Bij betaling achteraf vervalt het bedrag voor de teruggestuurde
        producten. Bij een deelretour betalen we de op de order toegerekende prijs van de teruggestuurde
        artikelen terug, na verrekening met het nog openstaande bedrag.
      </p>
      <p>
        Wij betalen uiterlijk 14 dagen na je melding terug via dezelfde betaalmethode, zonder kosten. Een
        ander middel gebruiken we alleen met je uitdrukkelijke instemming. Tenzij wij de producten zelf
        ophalen, mogen we wachten tot we ze terug hebben of tot je bewijst dat ze zijn verzonden, als dat
        eerder is.
      </p>
    </>
  )
}

export function ModelForm() {
  return (
    <section id="modelformulier">
      <h2>Modelformulier voor herroeping</h2>
      <p>
        Kopieer dit formulier alleen als je de koop wilt herroepen. Je kunt ook rechtstreeks{' '}
        <Link href="/herroepen">je aankoop herroepen</Link> of ons met een andere duidelijke verklaring laten
        weten dat je van de koop afziet.
      </p>
      <p>
        Aan Clamz, {merchant.location}, Nederland, {merchant.contact}.
      </p>
      <p>
        Hierbij deel ik / delen wij u mee dat ik / wij onze overeenkomst betreffende de verkoop van de
        volgende goederen herroep / herroepen.
      </p>
      <ul>
        <li>Product(en) en eventueel bestelnummer</li>
        <li>Besteld op of ontvangen op</li>
        <li>Naam en adres van de consument(en)</li>
        <li>Handtekening van de consument(en), alleen bij een papieren melding</li>
        <li>Datum</li>
      </ul>
      <p>Haal door wat niet van toepassing is.</p>
    </section>
  )
}
