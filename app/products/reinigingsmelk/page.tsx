import CompanionPage, { type CompanionProps } from '@/components/jelly/Companion'
import { pageMetadata } from '@/lib/site-metadata'

export const metadata = pageMetadata(
  '/products/reinigingsmelk',
  'Reinigingsmelk voor je gezicht · 190 ml',
  'Hoe gebruik je reinigingsmelk vóór een serum? Bekijk de ingrediënten, de pompflacon van 190 ml en de combinatie met Jelly Serum voor €78.',
  '/jelly/reinigingsmelk-gebruik.webp',
)

export default function Page(props: CompanionProps) {
  return <CompanionPage {...props} id="milk" />
}
