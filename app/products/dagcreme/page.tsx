import CompanionPage, { companionMetadata, type CompanionProps } from '@/components/jelly/Companion'

export function generateMetadata(props: CompanionProps) {
  return companionMetadata('cream', props)
}

export default function Page(props: CompanionProps) {
  return <CompanionPage {...props} id="cream" />
}
