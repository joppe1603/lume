import { getAllPosts } from '@/lib/journal'
import { jellySalesOpen } from '@/lib/jelly-service'
import { directorySections } from '@/lib/site-directory'
import Navigation from './mauyi/Navigation'

export default async function Navbar() {
  const pages = directorySections.flatMap((group) => group.pages.map(({ label, path }) => ({ label, path })))
  const articles = getAllPosts().map(({ title, slug }) => ({ label: title, path: '/journal/' + slug }))

  return (
    <Navigation
      sales={await jellySalesOpen()}
      pages={[
        ...pages,
        { label: 'Jelly Serum voor twee · €94', path: '/products/jelly-serum?set=duo' },
        { label: 'Jelly Serum voor drie · €132', path: '/products/jelly-serum?set=trio' },
        { label: 'De complete routine · €110', path: '/products/jelly-serum?extra=both' },
        { label: 'MAUYI Journal', path: '/journal' },
        ...articles,
      ]}
    />
  )
}
