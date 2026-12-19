import { shopLinks, products, installed, isInstalled } from '@/lib/collectie'
import { getAllPosts } from '@/lib/journal'
import { jellySalesOpen } from '@/lib/jelly-service'
import { directorySections } from '@/lib/site-directory'
import { hasOffer } from '@/lib/collectie/store'
import { productSearchPage } from '@/lib/page-search'
import Navigation from './mauyi/Navigation'

export default async function Navbar() {
  const pages = directorySections.flatMap((group) => group.pages)
  const articles = getAllPosts().map(({ title, slug }) => ({ label: title, path: '/journal/' + slug }))

  return (
    <Navigation
      departments={shopLinks}
      sales={await jellySalesOpen()}
      pages={[
        ...pages,
        { label: 'MAUYI Journal', path: '/journal' },
        ...products
          .filter((p) => p.options.some((o) => !o.incomplete))
          .map((p) => ({
            ...productSearchPage(p),
            ...(isInstalled(p) ? { photo: installed[p.slug].image } : {}),
            label: hasOffer(p) ? p.name : p.name + ' · Productgids',
          })),
        ...articles,
      ]}
    />
  )
}
