import { Frame } from '@/components/jelly/Store'
import { Unsubscribe } from '@/components/jelly/Forms'

export const metadata = { title: 'Afmelden bij MAUYI', robots: { index: false, follow: false } }

export default function Cancel() {
  return (
    <Frame>
      <main className="j-page">
        <h1>Afmelden bij MAUYI</h1>
        <Unsubscribe />
      </main>
    </Frame>
  )
}
