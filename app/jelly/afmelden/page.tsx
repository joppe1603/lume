import { Frame } from '@/components/jelly/Store'
import { Unsubscribe } from '@/components/jelly/Forms'

export const metadata = { title: 'Afmelden voor Jelly Serum', robots: { index: false, follow: false } }

export default function Cancel() {
  return (
    <Frame>
      <main className="j-page">
        <h1>Je afmelden voor de lancering</h1>
        <Unsubscribe />
      </main>
    </Frame>
  )
}
