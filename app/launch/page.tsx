import { permanentRedirect } from 'next/navigation'

// Send a real Location header even when Next would prerender a redirect as HTML.
export const dynamic = 'force-dynamic'

// Gebruik een schone bestemming zonder oude e-mailadressen of campagnetokens.
export default function Launch() {
  permanentRedirect('https://mauyi.nl/shop')
}
