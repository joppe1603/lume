import { notFound } from 'next/navigation'
import { Category } from '@/components/collectie/Collection'
import { departments, groupUrl } from '@/lib/collectie'
import { categoryImage } from '@/lib/collectie/themas'
import { groupItems } from '@/lib/collectie'
import { hasOffer } from '@/lib/collectie/store'
import { pageMetadata } from '@/lib/site-metadata'
export const dynamicParams = false
export function generateStaticParams() {
  return departments.map((g) => ({ collectie: g.slug }))
}
type Params = { params: Promise<{ collectie: string }> }
async function read({ params }: Params) {
  const { collectie } = await params
  const group = departments.find((g) => g.slug === collectie)
  if (!group) notFound()
  return group
}
const categories: Record<string, [string, string]> = {
  gezicht: ['Gezichtsverzorging van reiniger tot nachtcrème', 'Vergelijk gezichtsreinigers, toners, serums en crèmes voor je ochtend en avond. Bekijk per formule de textuur, ingrediënten en prijs per 100 ml.'],
  haar: ['Haarverzorging voor krullen, hoofdhuid en styling', 'Zoek een shampoo, conditioner, haarmasker of leave-in voor jouw wasdag. Vergelijk ook hoofdhuidverzorging en producten voor krullen.'],
  lichaam: ['Lichaamsverzorging voor bad en douche', 'Ontdek douchegel, handcrème, bodyserum, lichaamsolie en badzout. Vergelijk de geuren en bekijk ook de verzorging voor in en na het babybadje.'],
  'make-up': ['Make-up voor teint, ogen en lippen', 'Vergelijk de tinten van foundation, concealer, CC-stick en matte lippenstift. Bekijk bij elke kleur de ondertoon, verpakking en prijs.'],
  sets: ['Cadeaugids voor huid, haar en bad', 'Bekijk welke losse producten bij elkaar passen en in welke volgorde je ze gebruikt. De combinaties zijn productgidsen en zijn nog niet als set te bestellen.'],
  huis: ['Geurkaarsen van sojawas voor thuis', 'Welke geur past in je kamer? Vergelijk mos, veldbloemen, lavendel en heide en bekijk de vier geurkaarsen in glas met een katoenen lont.'],
  minis: ['Reisformaat of grote verpakking? Vergelijk de mini’s', 'Van vitamine C-serum tot keratineshampoo. Vergelijk bij elke mini de prijs en de totale inhoud van vijf zakjes met de grote verpakking.'],
}

export async function generateMetadata(props: Params) {
  const g = await read(props)
  const [title, description] = categories[g.slug] ?? [g.title, g.intro]
  const lead = groupItems(g).find(hasOffer)
  return pageMetadata(groupUrl(g), title, description, lead ? categoryImage(lead) : '/collectie/sfeer.webp')
}
export default async function Group(props: Params) {
  return <Category group={await read(props)} />
}
