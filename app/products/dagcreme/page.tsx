import CompanionPage, { type CompanionProps } from '@/components/jelly/Companion'
import { pageMetadata } from '@/lib/site-metadata'

export const metadata = pageMetadata(
  '/products/dagcreme',
  'Dagcrème met hyaluronzuur na je serum · 50 ml',
  'Wanneer breng je dagcrème aan na je serum? Bekijk de volgorde, ingrediënten en de set met MAUYI Jelly Serum voor €88 inclusief bezorging.',
  '/jelly/dagcreme-textuur.webp',
)

export default function Page(props: CompanionProps) {
  return <CompanionPage {...props} id="cream" />
}
