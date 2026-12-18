import { jellySalesOpen } from '@/lib/jelly-service'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import { CookieSettings } from '@/components/CookieBanner'
import { Seller } from '@/components/jelly/Merchant'
import '@/components/legal.css'
export const metadata: Metadata = {
  title: 'Privacy en cookies',
  description:
    'Waarom Clamz gegevens verwerkt als je de winkel van MAUYI gebruikt en hoe je je rechten uitoefent.',
  robots: { index: false, follow: true },
}
export default async function Privacy() {
  const sales = await jellySalesOpen()
  return (
    <Frame>
      <main className="legal-page">
        <header>
          <h1>Privacy en cookies</h1>
          <p>Versie van 18 december 2026 voor mauyi.nl</p>
        </header>
        <div>
          <section>
            <h2>Wie beheert je gegevens?</h2>
            <Seller privacy />
          </section>
          <section>
            <h2>{sales ? 'Als je bestelt' : 'Gegevens bij een toekomstige bestelling'}</h2>
            {!sales && (
              <p>
                <strong>De kassa is gesloten.</strong> Je kunt nu geen bestelling plaatsen. Via de kassa
                verzamelen we daarom geen nieuwe bestel- of betaalgegevens. Hieronder lees je hoe we bij de
                start van de serumverkoop met deze gegevens willen omgaan.
              </p>
            )}
            <p>
              {sales ? 'Je kunt zonder account bestellen.' : 'Bij de start kun je zonder account bestellen.'}{' '}
              Wij gebruiken je naam, adres, e-mailadres, telefoonnummer, gekozen artikelen, ordernummer,
              bedragen, betaalstatus en verzendgegevens om de koop uit te voeren. Je factuuradres is ook je
              afleveradres. Zonder de benodigde aflever- en contactgegevens kunnen wij de bestelling niet
              bezorgen. Je hoeft geen toestemming voor reclame of statistieken te geven.
            </p>
            <p>
              WooCommerce verwerkt de order in onze eigen winkelomgeving. Voor betalingen delen we de
              benodigde bestel-, betaal- en contactgegevens met{' '}
              <a href="https://stripe.com/nl/privacy">Stripe</a> via WooPayments. Stripe bepaalt zelf hoe het
              betalingen, fraudecontroles en wettelijke verplichtingen afhandelt. De winkel ontvangt de
              betalingsreferentie en de status. De volledige kaartgegevens of inloggegevens van je bank
              krijgen wij niet.
            </p>
            <p>
              Alleen als je achteraf wilt betalen, krijgt{' '}
              <a href="https://www.klarna.com/nl/privacy/">Klarna</a> via WooPayments de gegevens voor je
              aanvraag, zoals je naam, contactgegevens, adres, artikelen en bedrag. Wij delen die om je
              gekozen betaling uit te voeren. Klarna is zelf verantwoordelijk voor de beoordeling,
              facturering en inning. Het kan daarvoor ook je identiteit en kredietwaardigheid bij andere
              bronnen controleren. Lees in de privacyverklaring van Klarna hoe je hierover een vraag stelt of
              je rechten uitoefent.
            </p>
            <p>
              Selfnamed verzorgt de productie, pakbon en verzending vanuit Letland. De koppeling geeft het
              bestelnummer, de besteldatum, artikelen, aantallen, bedragen, btw, valuta, gekozen verzend- en
              betaalwijze, naam, e-mail, telefoonnummer en factuur- en afleveradres door. De vervoerder
              gebruikt de bezorg- en contactgegevens om het pakket bij je af te leveren en de verzending te
              volgen. Je antwoorden op de serumtest, je etiket en je winkelgedrag gaan niet mee.
            </p>
            <p>
              Voor het versturen van bestelberichten gebruikt Clamz Resend. Deze dienst verwerkt daarvoor je
              e-mailadres, berichtinhoud en technische gegevens over de bezorging. Voor een herroeping
              verwerken wij je melding, naam, orderkenmerk, contactadres en ontvangsttijd om je rechten uit te
              voeren en de ontvangst te bevestigen.
            </p>
          </section>
          <section>
            <h2>Als je iets vraagt of bewaart</h2>
            <p>
              Als je contact opneemt, verwerken wij de naam, contactgegevens en informatie die je zelf
              meestuurt om je vraag te beantwoorden. Dat doen we voor de uitvoering of voorbereiding van de
              koop, voor wettelijke verplichtingen bij klachten of vanwege ons gerechtvaardigde belang om
              andere vragen te beantwoorden. Stuur geen medische gegevens of kopie van je identiteitsbewijs
              mee.
            </p>
            <p>
              Je serumtest, routinekaart en ingeplakte ingrediënten blijven op je apparaat. Als je een
              favoriet of een set bewaart, onthoudt je browser de gekozen producten, uitvoeringen en
              vervaldatum op dit apparaat. Je kunt ze zelf verwijderen via het hartje. Na 30 dagen vervalt
              elke keuze en ruimen we die bij je volgende bezoek op. Hiervoor gebruiken we geen e-mailadres.
            </p>
            <p>
              We sturen alleen een keuze-, winkelmand- of herhaalherinnering als die optie beschikbaar is en
              je er apart om vraagt. Wij gebruiken dan het e-mailadres, tijdstip van toestemming, productkeuze
              en zo nodig het bestelnummer en de leverdatum. Je kunt je verzoek intrekken via de link of per
              e-mail. Een nieuwe bestelling stopt een eerdere keuze- of winkelmandherinnering.
            </p>
          </section>
          <section id="cookies">
            <h2>Cookies en je keuze</h2>
            <p>
              De winkel gebruikt noodzakelijke cookies en browseropslag voor de winkelmand, je betaalbezoek,
              je eigen bewaarde selectie en je cookiekeuze. De winkelmand van WooCommerce heeft een sessie die
              in principe na twee dagen afloopt. Je kunt zelf je browsergegevens wissen.
            </p>
            <p>
              Alleen als je statistieken toestaat, tellen wij in WooCommerce stappen zoals een
              productweergave, de etiketcheck of een klik naar de kassa. De telling bevat een datum, kanaal en
              stap. Het tabblad onthoudt tijdelijk de eerste campagnelink en welke stappen al zijn geteld. De
              winkelmand kan dan tijdelijk de campagnenaam bevatten. We controleren je keuze bij het plaatsen
              van de bestelling opnieuw. Als je nog toestemming geeft, kan de campagnenaam bij je bestelling
              staan. De telling bevat geen antwoorden, e-mailadressen of ingeplakte tekst. We gebruiken in
              deze winkelversie geen advertentiepixels of apparaatvingerafdrukken.
            </p>
            <p>
              Je cookiekeuze blijft maximaal 180 dagen geldig. Daarna staan statistieken weer uit. Trek
              toestemming in via de knop hieronder of ‘Cookiekeuze’ onderaan de site. Dat verandert niets aan
              het gebruik van gegevens dat daarvoor rechtmatig was.
            </p>
            <CookieSettings />
          </section>
          <section>
            <h2>Opslag en beveiliging</h2>
            <p>
              Vercel verzorgt de website. Onze hostingpartijen en technische dienstverleners verwerken onder
              andere het IP-adres, tijdstip, opgevraagde pagina en technische foutinformatie. Ons
              gerechtvaardigd belang is een werkende en veilige winkel, het voorkomen van misbruik en het
              afhandelen van incidenten. We gebruiken hiervoor geen geautomatiseerde besluitvorming met
              juridische of vergelijkbaar ingrijpende gevolgen.
            </p>
            <p>
              Voor zover dienstverleners in onze opdracht werken, maken wij afspraken over vertrouwelijkheid,
              beveiliging en verwijdering. Sommige leveranciers, waaronder Vercel en Resend, kunnen gegevens
              buiten de Europese Economische Ruimte verwerken, ook in de Verenigde Staten. Voor zulke
              doorgiften is een toepasselijk adequaatheidsbesluit of een passende waarborg nodig, zoals
              Europese standaardcontractbepalingen met waar nodig aanvullende maatregelen. Je kunt ons vragen
              welke waarborg geldt en een kopie daarvan opvragen.
            </p>
            <p>
              We gebruiken oude inschrijvingen in Supabase niet voor deze winkel. Voor inzage of verwijdering
              kun je <Link href="/community">Clamz bereiken</Link>.
            </p>
          </section>
          <section>
            <h2>Hoe lang bewaren we gegevens?</h2>
            <ul>
              <li>
                Fiscaal noodzakelijke factuur- en betaalgegevens bewaren wij in beginsel zeven jaar op grond
                van de fiscale bewaarplicht. Als een bijzondere wettelijke termijn geldt, volgen we die.
              </li>
              <li>
                Andere order-, leverings- en retourgegevens gebruiken we zolang dat nodig is om de koop, een
                klacht of een wettelijke garantie af te handelen. We beoordelen na afronding welke gegevens
                nog nodig zijn. Voor een concreet geschil bewaren we alleen het noodzakelijke bewijs zolang de
                vordering kan worden behandeld.
              </li>
              <li>
                Losse servicevragen bewaren we tot de afhandeling. Beveiligingsinformatie bewaren we zolang
                nodig voor onderzoek en herstel. Bij een lopend incident of wettelijke verplichting kan dat
                langer zijn.
              </li>
              <li>
                Een herinneringsadres verdwijnt uit de verzendwachtrij bij afmelding of overdracht aan de
                maildienst. Technische herinneringsregistraties worden na 30 dagen opgeruimd. Zonder
                bevestigde levering vervalt een verzoek na 90 dagen.
              </li>
            </ul>
          </section>
          <section>
            <h2>Je rechten</h2>
            <p>
              Je mag vragen om inzage, correctie, verwijdering, beperking of overdracht van gegevens als de
              voorwaarden daarvoor zijn vervuld. Je kunt toestemming op elk moment intrekken en bezwaar maken
              tegen verwerking op grond van een gerechtvaardigd belang. Bezwaar tegen direct marketing
              respecteren wij altijd. Een wettelijke bewaarplicht kan verwijdering beperken.
            </p>
            <p>
              Mail <a href="mailto:info@clamz.nl">info@clamz.nl</a>. We controleren zo nodig of het verzoek
              van jou komt. We antwoorden binnen één maand. Bij complexe of talrijke verzoeken kan dat
              maximaal twee maanden langer duren. In dat geval leggen we binnen de eerste maand uit waarom. Je
              kunt ook een klacht indienen bij de{' '}
              <a href="https://autoriteitpersoonsgegevens.nl/">Autoriteit Persoonsgegevens</a>.
            </p>
          </section>
        </div>
      </main>
    </Frame>
  )
}
