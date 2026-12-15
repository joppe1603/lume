import Link from 'next/link'
import { JELLY_URL } from '@/lib/jelly'

const labels: Record<string, string> = {
  [JELLY_URL]: 'Jelly Serum',
  '/products/reinigingsmelk': 'Reinigingsmelk',
  '/products/dagcreme': 'Dagcrème',
  '/routine': 'Routine',
  '/serumtest': 'Serumtest',
  '/ingredients': 'Ingrediënten',
  '/science': 'De formule',
  '/alternatives': 'Serums vergelijken',
  '/journal': 'Journal',
  '/waarom-mauyi': 'Over MAUYI',
  '/philosophy': 'Onze filosofie',
  '/faq': 'Veelgestelde vragen',
  '/community': 'Contact',
  '/retourbeleid': 'Verzending en retourneren',
  '/privacy': 'Privacybeleid',
  '/voorwaarden': 'Algemene voorwaarden',
  '/press': 'Pers',
  '/products/reset-serum': 'Reset Serum-archief',
  '/sitemap': 'Sitemap',
}

const parents: Record<string, string> = {
  '/science': '/ingredients',
  '/products/reinigingsmelk': '/routine',
  '/products/dagcreme': '/routine',
  '/philosophy': '/waarom-mauyi',
  '/press': '/waarom-mauyi',
}

export default function Breadcrumbs({ path }: { path: string }) {
  if (!labels[path]) return null
  const trail = [{ href: '/', label: 'Home' }]
  if (parents[path]) trail.push({ href: parents[path], label: labels[parents[path]] })
  trail.push({ href: path, label: labels[path] })
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ href, label }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: label,
      item: 'https://mauyi.nl' + href,
    })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="ma-breadcrumbs" aria-label="Kruimelpad">
        <ol>
          {trail.map(({ href, label }, index) => (
            <li key={href}>
              {index > 0 && <span aria-hidden="true">/</span>}
              {href === path ? <span aria-current="page">{label}</span> : <Link href={href}>{label}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
