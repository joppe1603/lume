import { permanentRedirect } from 'next/navigation'

// Gebruik een schone bestemming zonder oude e-mailadressen of campagnetokens.
export default function Winkel() {
  permanentRedirect('/shop')
}
