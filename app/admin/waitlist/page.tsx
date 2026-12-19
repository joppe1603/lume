import type { Metadata } from 'next'
import AdminWaitlist from './AdminWaitlist'

export const metadata: Metadata = {
  title: 'Aanmeldarchief | MAUYI',
  robots: { index: false, follow: false },
}

export default function AdminWaitlistPage() {
  return <AdminWaitlist />
}
