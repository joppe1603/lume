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
        { label: 'MAUYI Journal', path: '/journal' },
        ...articles,
      ]}
    />
  )
}
