import CompanionPage, { companionMetadata, type CompanionProps } from '@/components/jelly/Companion'

export function generateMetadata(props: CompanionProps) {
  return companionMetadata('milk', props)
}

export default function Page(props: CompanionProps) {
  return <CompanionPage {...props} id="milk" />
}
