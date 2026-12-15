import { jellySalesOpen } from '@/lib/jelly-service'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import { Seller, WithdrawalRights, ModelForm } from '@/components/jelly/Merchant'
import { merchant, shippingText } from '@/lib/merchant'
import '@/components/legal.css'
export const metadata: Metadata = {
  title: 'Verkoopvoorwaarden',
  description: 'Verkoopvoorwaarden voor de producten van MAUYI.',
  robots: { index: false, follow: true },
}
export default async function Terms() {
  const sales = await jellySalesOpen()
  return (
    <Frame>
      <main className="legal-page">
        <header>
          <h1>Verkoopvoorwaarden</h1>
          {!sales && (
            <p>
              <strong>Je kunt nog niet bestellen.</strong> De informatie over betalen en bezorgen geldt bij de
              start van de verkoop van Jelly Serum en de bijbehorende sets. De overige collectie bestaat uit
              voorbeelden en is geen aanbod.
            </p>
          )}
          <p>Versie van 15 december 2026 voor aankopen op mauyi.nl</p>
        </header>
        <div>
          <section>
            <h2>Bij wie koop je?</h2>
            <Seller />
            <p>
              Deze voorwaarden gelden voor consumenten die bestellen via mauyi.nl. Je kunt de{' '}
              <a href="/verkoopvoorwaarden.txt" download>
                voorwaarden en het modelformulier opslaan
              </a>
              . Bij je orderbevestiging krijg je een exemplaar.
            </p>
          </section>
          <section>
            <h2>Je bestelling</h2>
            <p>
              Je kiest een aantal flacons en eventueel extra producten. Je kunt je selectie, bezorgadres en
              betaling controleren en wijzigen voordat je op ‘Bestellen en betalen’ klikt. Met die knop plaats
              je een bestelling met betalingsverplichting. We bevestigen de ontvangst per e-mail. De koop is
              gesloten zodra we de bestelling in de orderbevestiging aanvaarden. Een bewaarde keuze of
              proefbestelling is geen koop.
            </p>
            <p>
              Een product dat na het sluiten van de koop toch niet leverbaar is, melden wij direct. We leveren
              alleen een alternatief of spreken een nieuwe termijn af als je dat wilt. Bij beëindiging van de
              koop betalen we je onverwijld terug.
            </p>
          </section>
          <section>
            <h2>Prijzen en betalen</h2>
            <p>
              Alle prijzen zijn inclusief btw en standaardbezorging op één Nederlands adres. Eén Jelly Serum
              van 30 ml kost €52. Twee flacons kosten €94 en drie €132. Eén reinigingsmelk van 190 ml kost €26
              extra en één dagcrème van 50 ml €36. Bij beide samen zie je €24 voor de melk en €34 voor de
              crème. Het totaal en alle artikelprijzen staan vóór betaling in de kassa.
            </p>
            <p>
              Je betaalt het totaalbedrag in één keer. Je kunt direct betalen met iDEAL of achteraf via
              Billink. Vooruitbetalen is vrijwillig. Clamz rekent geen betaaltoeslag.
            </p>
            <p>
              Billink beoordeelt of je achteraf kunt betalen. Na acceptatie krijg je bij verzending een
              factuur van Billink. Je betaalt het volledige bedrag binnen 14 dagen aan Billink. Houd de
              vervaldatum op de factuur aan. Bij te late betaling kunnen er kosten bijkomen. Zie de{' '}
              <a href="https://www.billink.nl/gebruikersvoorwaarden">voorwaarden van Billink</a>. Krijg je
              geen akkoord of is je pakket niet op tijd binnen? Neem contact op met Clamz. Je hoeft niet
              alsnog vooruit te betalen.
            </p>
          </section>
          <section>
            <h2>Bezorging</h2>
            <p>
              {shippingText} Wij blijven verantwoordelijk voor je bestelling tot jij of een door jou
              aangewezen ontvanger het pakket in ontvangst neemt.
            </p>
            <p>
              Bij vertraging informeren wij je. Na overschrijding van de levertermijn kun je ons een redelijke
              extra termijn geven. Leveren wij dan nog steeds niet, dan kun je de koop ontbinden. Dat kan
              direct als we levering weigeren of als een bij de koop kenbaar gemaakte, essentiële leverdatum
              niet wordt gehaald. Bij ontbinding betalen wij je zonder onnodige vertraging terug. Je
              bedenktijd kun je ook al vóór levering gebruiken.
            </p>
          </section>
          <section>
            <h2>Je aankoop herroepen</h2>
            <p>
              Tot en met 14 dagen vanaf de dag na ontvangst kun je zonder reden afzien van de koop. Bij één
              bestelling in meerdere zendingen begint die termijn na ontvangst van het laatste product. Valt
              de laatste dag op een zaterdag, zondag of erkende feestdag, dan telt de eerstvolgende werkdag.
            </p>
            <p>
              Gebruik <Link href="/herroepen">Aankoop herroepen</Link> onderaan elke pagina, mail ons, bel of
              stuur post. Vermeld om welke bestelling het gaat. Een tijdige ondubbelzinnige melding is genoeg.
              Een reden of het modelformulier is niet verplicht. Na een online melding krijg je direct een
              ontvangstbevestiging met de inhoud, datum en tijd.
            </p>
            <WithdrawalRights />
          </section>
          <section>
            <h2>Wettelijke garantie en klachten</h2>
            <p>
              Het product moet voldoen aan wat je er redelijkerwijs van mag verwachten. Is het verkeerd,
              beschadigd of ondeugdelijk? Meld dit bij Clamz. Een melding binnen twee maanden na ontdekking is
              altijd op tijd. Een foto kan helpen, maar is niet verplicht. Wij zoeken kosteloos en binnen
              redelijke tijd een passende oplossing, zoals herstel of vervanging. Als de wet dat toelaat, kun
              je ook prijsvermindering of ontbinding vragen.
            </p>
            <p>
              De wettelijke garantie staat los van de bedenktijd. Clamz blijft je aanspreekpunt, ook als het
              probleem bij Selfnamed of de vervoerder is ontstaan. We beperken je wettelijke recht op
              schadevergoeding niet.
            </p>
          </section>
          <section>
            <h2>Geschillen en privacy</h2>
            <p>
              Op de koop is Nederlands recht van toepassing. Dwingende bescherming uit het recht van je
              woonland blijft gelden. Je kunt een geschil voorleggen aan de volgens de wet bevoegde rechter.
              Mail een klacht naar <a href={'mailto:' + merchant.contact}>{merchant.contact}</a>.
            </p>
            <p>
              In de <Link href="/privacy">privacyverklaring</Link> lees je hoe we met je gegevens omgaan.
            </p>
          </section>
          <ModelForm />
        </div>
      </main>
    </Frame>
  )
}
