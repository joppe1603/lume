import type { Metadata } from 'next'
import Link from 'next/link'
import { Frame } from '@/components/jelly/Store'
import { merchant, returnNotice } from '@/lib/merchant'
import { jellyStatus } from '@/lib/jelly-service'
import { WithdrawForm } from './WithdrawForm'
import '@/components/legal.css'
import './withdraw.css'
export const metadata: Metadata = {
  title: 'Aankoop herroepen',
  description: 'Laat Clamz weten dat je afziet van een MAUYI-bestelling.',
  robots: { index: false, follow: true },
  referrer: 'no-referrer',
}
export default async function Withdrawal() {
  const { withdrawals } = await jellyStatus()
  return (
    <Frame>
      <main className="legal-page ma-withdraw" data-private>
        <header>
          <h1>Aankoop herroepen</h1>
          <p>Je kunt de hele bestelling of een deel ervan herroepen. Een reden opgeven hoeft niet.</p>
        </header>
        <div>
          {withdrawals ? (
            <WithdrawForm />
          ) : (
            <section>
              <h2>Herroep per e-mail</h2>
              <p>Vermeld je naam, het bestelnummer en wat je wilt terugsturen.</p>
              <a className="action" href={'mailto:' + merchant.contact + '?subject=Herroeping%20MAUYI'}>
                Mail je herroeping
              </a>
            </section>
          )}
          <section>
            <h2>{withdrawals ? 'Ook zonder formulier' : 'Bedenktijd en contact'}</h2>
            <p>
              Je kunt al vóór levering herroepen en tot en met 14 dagen vanaf de dag na ontvangst. Je mag dat
              ook doen via{' '}
              <a href={'mailto:' + merchant.contact + '?subject=Herroeping%20MAUYI'}>{merchant.contact}</a>,
              telefonisch via <a href={merchant.dial}>{merchant.phone}</a> of per post. Je hebt geen account
              of voorafgaande toestemming nodig.
            </p>
            <p>
              {returnNotice} Na je melding heb je nog 14 dagen om terug te sturen.{' '}
              <Link href="/retourbeleid">Lees hoe terugzending en terugbetaling werken</Link>.
            </p>
          </section>
        </div>
      </main>
    </Frame>
  )
}
