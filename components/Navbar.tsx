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
      pages={[...pages, { label: 'MAUYI Journal', path: '/journal' }, ...articles]}
    />
  )
}
