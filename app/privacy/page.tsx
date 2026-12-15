import type { Metadata } from 'next'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import '@/components/legal.css'
import { CookieSettings } from '@/components/CookieBanner'

export const metadata: Metadata = {
  title: 'Privacybeleid',
  description: 'Hoe MAUYI omgaat met jouw persoonsgegevens.',
  robots: { index: false, follow: false },
}

const lastUpdated = '15 december 2026'

export default function PrivacyPage() {
  return (
    <Frame>
      <main className="legal-page">
        <header>
          <h1>Privacybeleid</h1>
          <p>Laatst bijgewerkt op {lastUpdated}</p>
        </header>
        <div>
          <section>
            <h2>Aanmelden en bestellen</h2>
            <p>
              Voor het eenmalige lanceringsbericht bewaren we in WooCommerce je e-mailadres, het
              aanmeldmoment, de pagina of campagne waar je binnenkwam en het gebruikte formulier. Als je bij
              de aanmelding een aantal flacons of extra producten koos, bewaren we die selectie om je in die
              ene e-mail naar je gekozen combinatie te verwijzen. De tekst van je etiketcheck, de antwoorden
              op de serumtest en je persoonlijke routinekaart blijven op je eigen apparaat. Je kunt je
              afmelden via je afmeldlink of via hallo@mauyi.nl. De aanmeldingen staan apart van de eerdere
              Reset-wachtlijst. Bij bestelling verwerkt onze WooCommerce-winkel je bestel- en adresgegevens.
              Voor betaling gaan de benodigde betaalgegevens naar Mollie en voor bezorging delen we je
              aflevergegevens met onze leverancier en vervoerder.
            </p>
          </section>
          <section>
            <h2>Je keuze bewaren en herinneringen</h2>
            <p>
              Kies je ‘Bewaar mijn keuze’, dan slaat deze browser alleen de producten en de vervaldatum op. Na
              30 dagen vervalt je keuze en bij je volgende bezoek ruimen we die op. Je kunt je keuze ook
              eerder verwijderen. Hiervoor hebben we geen e-mailadres nodig.
            </p>
            <p>
              Zodra we herinneringen aanbieden, kies je er apart voor. Je kunt je selectie de volgende dag
              laten mailen of bij de kassa één herinnering vragen als je niet bestelt. Die komt na ongeveer
              drie uur of de volgende ochtend. Een nieuwe bestelling met hetzelfde adres stopt die
              herinnering. Je kunt ook kiezen voor één seintje om opnieuw te bestellen na 6, 8 of 12 weken
              vanaf de bevestigde bezorging. Een inschrijving voor de lancering geeft hiervoor geen
              toestemming.
            </p>
            <p>
              Voor de herinnering gebruiken we je e-mailadres, productkeuze, tijdstip van toestemming en waar
              nodig het bestelnummer. Je kunt dit verzoek intrekken met de afmeldlink of via hallo@mauyi.nl.
              Na afmelding of overdracht aan onze maildienst wissen we het adres uit de wachtrij. De
              technische registratie met een gehashte controlecode wordt daarna bij de dagelijkse opschoning
              na 30 dagen verwijderd. Zonder bevestiging van bezorging vervalt het verzoek na 90 dagen. De
              administratie van je bestelling staat hier los van.
            </p>
          </section>
          <section>
            <h2>1. Wie zijn wij</h2>
            <p>
              Clamz, de onderneming achter MAUYI, is verantwoordelijk voor de verwerking van persoonsgegevens
              zoals beschreven in dit privacybeleid. Wij zijn bereikbaar via{' '}
              <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a>.
            </p>
          </section>

          <section>
            <h2>2. Welke gegevens verzamelen wij</h2>
            <p>Welke gegevens we verzamelen, hangt af van hoe je MAUYI gebruikt.</p>
            <ul>
              {[
                { label: 'E-mailadres', desc: 'Wanneer je je inschrijft voor de wachtlijst of nieuwsbrief.' },
                {
                  label: 'Bestelgegevens',
                  desc: 'Naam, e-mailadres, adres, producten en orderstatus wanneer je een bestelling plaatst.',
                },
                {
                  label: 'Herkomst- en campagnedata',
                  desc: 'Pagina, referrer en UTM-parameters zodat wij begrijpen hoe mensen MAUYI vinden.',
                },
                {
                  label: 'Gebruiksdata op onze website',
                  desc: 'Bezochte pagina’s, klikken, formulierstappen en links naar andere websites. De antwoorden in de serumtest en wat je in de zoekbalk typt blijven in je browser.',
                },
                {
                  label: 'Technische gegevens',
                  desc: 'IP-hash, user agent, browser, apparaat, schermgrootte, taal, tijdzone en foutmeldingen.',
                },
                {
                  label: 'Apparaatherkenning',
                  desc: 'We gebruiken browser- en apparaatsignalen, zoals grafische kenmerken van je browser, alleen met toestemming of waar strikt noodzakelijk voor beveiliging. Waar mogelijk slaan we deze op als hashes.',
                },
                {
                  label: 'Toestemmingsgegevens',
                  desc: 'Welke cookie- en trackingkeuzes je hebt gemaakt, wanneer en voor welke versie van dit beleid.',
                },
              ].map((item) => (
                <li key={item.label}>
                  <span>
                    <strong>{item.label}</strong> · {item.desc}
                  </span>
                </li>
              ))}
            </ul>
            <p>
              Wij volgen niet wat je buiten MAUYI op andere websites zoekt of bekijkt. Betaalgegevens worden
              verwerkt door onze betaalprovider. MAUYI bewaart zelf geen volledige kaart- of bankgegevens.
            </p>
          </section>

          <section>
            <h2>3. Waarom verwerken wij jouw gegevens</h2>
            <p>Waar we je gegevens voor gebruiken hangt af van je bezoek.</p>
            <ul>
              {[
                'Het verwerken van wachtlijstinschrijvingen, bestellingen en klantenservice.',
                'Het meten en verbeteren van pagina’s, formulieren, checkout en campagnes.',
                'Het voorkomen van spam, fraude, misbruik, scraping en technische storingen.',
                'Het tonen en meten van relevante marketing wanneer je daarvoor toestemming hebt gegeven.',
              ].map((item, i) => (
                <li key={i}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>Wij sturen geen ongewenste commerciële e-mails en verkopen jouw gegevens nooit aan derden.</p>
          </section>

          <section>
            <h2>4. Grondslag voor verwerking</h2>
            <p>
              Wij verwerken gegevens op basis van toestemming, uitvoering van een overeenkomst,
              gerechtvaardigd belang voor beveiliging en verbetering van onze website, of een wettelijke
              verplichting. Marketing, analytics en apparaatherkenning gebruiken wij alleen wanneer jij
              daarvoor toestemming geeft, tenzij een beperkte verwerking strikt noodzakelijk is voor
              beveiliging of fraudepreventie.
            </p>
          </section>

          <section>
            <h2>5. Bewaartermijn</h2>
            <p>
              Wachtlijst- en nieuwsbriefgegevens bewaren wij totdat je je afmeldt of de lijst niet langer
              actief is. Ordergegevens bewaren wij zolang dat nodig is voor levering, klantenservice en
              wettelijke administratieplichten. Losse meetgegevens bewaren wij in principe maximaal 12
              maanden. Samengevoegde statistieken kunnen langer bewaard blijven. Ruwe fingerprintcomponenten
              vermijden wij waar mogelijk of verwijderen wij binnen 30 dagen. Hashes en risicosignalen bewaren
              wij maximaal 12 maanden, tenzij misbruiksonderzoek langer nodig maakt.
            </p>
          </section>

          <section id="cookies">
            <h2>6. Cookies</h2>
            <p>Je kunt je keuze hier opnieuw instellen.</p>
            <CookieSettings />
            <p>
              Onze website gebruikt cookies en vergelijkbare technieken. Je kunt kiezen welke categorieën je
              accepteert via de cookiebanner die verschijnt bij je eerste bezoek.
            </p>
            <ul>
              {[
                {
                  label: 'Noodzakelijke cookies',
                  desc: 'Altijd actief. Vereist voor het correct functioneren van de website, winkelwagen, beveiliging en het opslaan van jouw voorkeuren.',
                },
                {
                  label: 'Analytische cookies',
                  desc: 'Alleen met jouw toestemming. Helpen ons begrijpen welke pagina’s, klikken en formulieren goed werken.',
                },
                {
                  label: 'Marketingcookies',
                  desc: 'Alleen met jouw toestemming. Helpen campagnes te meten en relevante advertenties of doelgroepen te maken via toegestane platformen.',
                },
                {
                  label: 'Apparaatherkenning',
                  desc: 'Alleen met jouw toestemming, behalve beperkte noodzakelijke beveiligingssignalen. Helpt terugkerende apparaten, fraude en misbruik te herkennen.',
                },
              ].map((item) => (
                <li key={item.label}>
                  <span>
                    <strong>{item.label}</strong> · {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>7. Derde partijen</h2>
            <p>
              Wij maken gebruik van <strong>Supabase</strong> voor opslag van wachtlijst-, order-, consent- en
              trackinggegevens. Supabase verwerkt gegevens in overeenstemming met de AVG en gebruikt waar
              nodig standaard contractbepalingen. Meer informatie vind je op{' '}
              <a href="https://supabase.com/privacy" target="_blank" rel="noreferrer">
                supabase.com/privacy
              </a>
              .
            </p>
            <p>
              Voor betalingen gebruiken wij Mollie. Voor e-mailcommunicatie kunnen wij Resend gebruiken. Voor
              hosting en bezoekstatistieken gebruiken we Vercel. Met je toestemming tellen we in WooCommerce
              per dag en kanaal hoe vaak bezoekers bijvoorbeeld een set bekijken, de test afronden of een
              deellink gebruiken. Deze telling bevat geen klantnummer of e-mailadres. Om dubbel tellen te
              beperken, onthoudt het tabblad lokaal welke stappen al zijn geteld. Als Google Analytics 4 is
              ingeschakeld, meten we daarmee bezoeken en aanmeldingen na je toestemming. Daarbij staan
              advertentiecookies uit. Wij delen gegevens niet met derden voor verkoop, en beperken iedere
              verwerking tot wat nodig is voor de genoemde doeleinden of waarvoor jij toestemming hebt
              gegeven.
            </p>
          </section>

          <section>
            <h2>8. Jouw rechten</h2>
            <p>De AVG geeft je onder meer de volgende rechten.</p>
            <ul>
              {[
                'Recht op inzage in jouw gegevens.',
                'Recht op correctie van onjuiste gegevens.',
                'Recht op verwijdering van jouw gegevens.',
                'Recht op beperking van de verwerking.',
                'Recht op overdraagbaarheid van gegevens.',
                'Recht om bezwaar te maken tegen verwerking.',
                'Recht om toestemming in te trekken.',
              ].map((item, i) => (
                <li key={i}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              Stuur een e-mail naar <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a> om gebruik te maken van
              jouw rechten. Wij reageren binnen 30 dagen.
            </p>
            <p>
              Je hebt ook het recht om een klacht in te dienen bij de Autoriteit Persoonsgegevens:{' '}
              <a href="https://autoriteitpersoonsgegevens.nl" target="_blank" rel="noreferrer">
                autoriteitpersoonsgegevens.nl
              </a>
              .
            </p>
          </section>

          <section>
            <h2>9. Beveiliging</h2>
            <p>
              Wij nemen passende technische en organisatorische maatregelen om jouw gegevens te beschermen
              tegen ongeautoriseerde toegang, verlies of misbruik. Alle verbindingen zijn beveiligd via HTTPS.
            </p>
          </section>

          <section>
            <h2>10. Wijzigingen</h2>
            <p>
              Wij kunnen dit privacybeleid van tijd tot tijd bijwerken. De meest recente versie staat altijd
              op deze pagina met de datum van de laatste wijziging.
            </p>
          </section>
          <nav className="action-row" aria-label="Meer informatie">
            <Link className="text-link" href="/community">
              Contact met MAUYI
            </Link>
            <Link className="text-link" href="/retourbeleid">
              Verzending en retour
            </Link>
          </nav>
        </div>
      </main>
    </Frame>
  )
}
