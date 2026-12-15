import { redirect } from 'next/navigation'
import { JELLY_URL } from '@/lib/jelly'

// The former signup confirmation must never suggest that a purchase went through.
// Discard old email and campaign parameters.
export default function ThanksPage() {
  redirect(JELLY_URL)
}
