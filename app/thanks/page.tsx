import type { Metadata } from 'next'
import ThanksContent from './ThanksContent'

export const metadata: Metadata = {
  title: 'Je aanmelding',
  description: 'Informatie over de eerdere aanmeldingen bij MAUYI.',
  robots: { index: false, follow: false },
}

export default function ThanksPage() {
  return <ThanksContent />
}
