import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { pageMetadata } from '@/lib/site-metadata'
import { jellySalesOpen } from '@/lib/jelly-service'
import SerumTest from '@/components/mauyi/SerumTest'
import '@/components/mauyi/seo.css'

export const metadata = pageMetadata('/serumtest',
  'Serumtest: past een hyaluronzuur-gel bij jouw huid?',
  'Vier vragen, dertig seconden. Ontdek of het MAUYI Jelly Serum bij je huid past, of dat je beter een parfumvrij serum kiest.',
  '/jelly/textuur.webp')

export default async function Page() {
  const sales = await jellySalesOpen()
  return <><Navbar/><main className="qz"><SerumTest sales={sales}/></main><Footer/></>
}
