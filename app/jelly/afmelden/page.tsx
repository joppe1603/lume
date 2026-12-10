import { Frame } from '@/components/jelly/Store'
import { Unsubscribe } from '@/components/jelly/Forms'
export const metadata={title:'Afmelden voor Jelly Serum',robots:{index:false,follow:false}}
export default function Cancel(){return <Frame><main className="j-page"><h1>Lanceringsbericht afmelden</h1><p>Bevestig dat je geen lanceringsbericht meer wilt ontvangen.</p><Unsubscribe/></main></Frame>}
