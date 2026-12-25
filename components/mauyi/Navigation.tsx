'use client'

import ActieBalk from '@/components/startactie/ActieBalk'
import Link from 'next/link'
import { searchPages, searchTerms, type SearchPage, type SearchResult } from '@/lib/page-search'
import { findAnswers, wantsAnswer, type SearchArticle } from '@/lib/journal-zoeken'
import './catalog-nav.css'
import Image from 'next/image'
import { catalogPicture } from '@/lib/collectie/atelier'
import { sheetControl } from './sheetControl'
import { Favourites } from '@/components/collectie/Favourites'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import Breadcrumbs from '../Breadcrumbs'
import Winkelmand from './Winkelmand'
import { Close, Menu, Search } from './icons'

const productLinks = [
  ['/shop/gezicht', 'Gezicht'],
  ['/ingredients', 'Ingrediënten'],
  ['/routine', 'Routine'],
]
const extrasLinks = [
  ['/keuzehulp', 'Keuzehulp'],
  ['/science', 'Texturen vergelijken'],
]
const brandLinks = [
  ['/serumtest', 'Kies je gezichtsserum'],
  ['/journal', 'Journal'],
  ['/waarom-mauyi', 'Over MAUYI'],
]
const serviceLinks = [
  ['/faq', 'Veelgestelde vragen'],
  ['/community', 'Contact'],
  ['/retourbeleid', 'Verzending en retour'],
]
function ProductThumb({ photo }: { photo: string }) {
  return <Image alt="" className="cn-thumb" src={catalogPicture(photo)} loading="lazy" width={54} height={54} />
}
function CategoryThumb({ index }: { index: number }) {
  if (index === 6) return <span aria-hidden="true" className="cn-thumb cn-minis" />
  return (
    <span
      aria-hidden="true"
      className="cn-thumb cn-mood"
      style={{ backgroundPosition: (index % 3) * 50 + '% ' + (index >= 3 ? 100 : 0) + '%' }}
    />
  )
}

export default function Navigation({
  sales,
  pages,
  guides,
  departments: allDepartments = [],
}: {
  sales: boolean
  pages: SearchPage[]
  guides: SearchArticle[]
  departments?: string[][]
}) {
  const path = usePathname()
  const menu = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    // Preserve typing in a search opened before hydration.
    const input = search.current?.querySelector('input')
    if (input?.value) setQuery(input.value.slice(0, 240))
  }, [])
  const shop = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const words = searchTerms(query)
  const departments = allDepartments.filter(([url]) =>
    ['/shop/gezicht', '/shop/haar', '/shop/lichaam', '/shop/make-up', '/shop/huis', '/shop/minis'].includes(url))
  const thumb = (url: string) => allDepartments.findIndex(([path]) => path === url)
  const catalog = departments.length > 1
  const hits = searchPages(pages, words)
  const ask = wantsAnswer(query)
  const guideSearch = words.length >= 3 && !!hits[0] && /^\/(?:alternatives|hyaluronzuur-serum|journal)\//.test(hits[0].path)
  const jumps = words.length && (ask || guideSearch || (!hits.length && words.length >= 2))
    ? findAnswers(guides, query, 3).map(({ path, q }) => ({ path, label: q }))
    : []
  const answersFirst = !hits.length || ((ask || guideSearch) && !/\b(koop|kopen|bestel|bestellen|prijs|tint)\b/i.test(query))
  const matches: SearchResult[] = answersFirst ? [...jumps, ...hits] : [...hits, ...jumps]
  const suggestions = catalog
    ? [
        ['/shop', 'Alle producten'],
        ['/keuzehulp', 'Help me kiezen'],
        ...departments,
        ['/routine/krullen', 'Je krullen verzorgen'],
        ['/routine/tint-kiezen', 'Je tint kiezen'],
      ]
    : [['/shop', 'De collectie'], ...productLinks, ...extrasLinks, ...brandLinks.slice(0, 2), ...serviceLinks]

  function links(items: string[][]) {
    return items.map(([href, label]) => (
      <Link
        key={href}
        href={href}
        prefetch={false}
        onClick={() => menu.current?.close()}
        aria-current={path === href ? 'page' : undefined}
      >
        {label}
      </Link>
    ))
  }

  return (
    <>
      <a className="ma-skip" href="#ma-inhoud">
        Naar de inhoud
      </a>
      <div className="store-note">
        {sales ? (
          <ActieBalk><Link prefetch={false} href="/retourbeleid#bezorging">Gratis bezorging in Nederland</Link></ActieBalk>
        ) : (
          <Link prefetch={false} href="/faq#bestellen">Hulp bij bestellen en bezorgen</Link>
        )}
      </div>
      <header className="masthead">
        <div className="masthead-inner">
          <button
            type="button"
            className="icon-control mobile-trigger"
            aria-label="Menu openen"
            aria-haspopup="dialog"
            {...sheetControl('ma-menu')}
            onClick={(event) => {
              event.preventDefault()
              event.currentTarget.focus({ preventScroll: true })
              menu.current?.showModal()
            }}
          >
            <Menu size={24} />
          </button>
          <nav className="main-links" aria-label="Verzorging">
            <button
              type="button"
              className="shop-trigger"
              aria-haspopup="dialog"
              {...sheetControl('ma-shop')}
              onClick={(event) => {
                event.preventDefault()
                event.currentTarget.focus({ preventScroll: true })
                shop.current?.showModal()
              }}
            >
              Shop
            </button>
            {links(catalog ? departments.slice(0, 3) : productLinks)}
          </nav>
          <Link prefetch={false} href="/" className="wordmark" aria-label="MAUYI, home">
            <img src="/icon.svg" width="31" height="31" alt="" />
            MAUYI
          </Link>
          <div className="site-tools">
            <nav className="main-links" aria-label="Ontdekken">
              {links(catalog ? [...departments.filter(([url]) => ['/shop/make-up', '/shop/minis'].includes(url)), ['/keuzehulp', 'Keuzehulp']] : brandLinks)}
            </nav>
            <button
              type="button"
              className="icon-control"
              aria-label="Zoeken"
              aria-haspopup="dialog"
              {...sheetControl('ma-search')}
              onClick={(event) => {
                event.preventDefault()
                event.currentTarget.focus({ preventScroll: true })
                search.current?.showModal()
                search.current?.querySelector('input')?.focus()
              }}
            >
              <Search />
            </button>
            <Favourites pages={pages} />
            {sales && <Winkelmand />}
          </div>
        </div>
      </header>
      <dialog
        ref={shop}
        id="ma-shop"
        className={'shop-sheet menu-sheet shop-collection' + (catalog ? ' cn-menu' : '')}
        aria-labelledby="shop-heading"
        onClick={(event) => {
          if (event.target === event.currentTarget) shop.current?.close()
        }}
      >
        <div className="sheet-content">
          <div className="sheet-head">
            <span id="shop-heading">De collectie</span>
            <button
              type="button"
              className="icon-control"
              aria-label="Collectie sluiten"
              {...sheetControl('ma-shop', 'close')}
              onClick={() => shop.current?.close()}
            >
              <Close />
            </button>
          </div>
          <nav aria-label="Alle categorieën" className="ma-collection-menu">
            {[['/shop', 'Alle producten'], ...departments].map(([href, name], i) => (
              <Link
                key={href}
                href={href}
                prefetch={false}
                onClick={() => shop.current?.close()}
                aria-current={path === href ? 'page' : undefined}
              >
                {catalog && i > 0 && <CategoryThumb index={thumb(href)} />}
                {name}
              </Link>
            ))}
          </nav>
          {catalog && (
            <Link
              className="cn-build"
              href="/routine"
              onClick={() => shop.current?.close()}
            >
              <CategoryThumb index={thumb('/shop/haar')} />
              <span>
                Kies je routine<small>Gezicht, haar, lichaam en make-up</small>
              </span>
            </Link>
          )}
          {catalog && (
            <Link href="/keuzehulp" className="cn-find" onClick={() => shop.current?.close()}>
              Start de keuzehulp
            </Link>
          )}
          <nav className="menu-main" aria-label="Kies per routine">
            {(catalog
              ? [
                  ['/routine/krullen', 'Voor je krullen'],
                  ['/routine/tint-kiezen', 'Je tint kiezen'],
                  ['/routine/avond', 'Je avondroutine'],
                  ['/routine/cadeau', 'Cadeaus kiezen'],
                ]
              : [...productLinks, ...extrasLinks]
            ).map(([href, name]) => (
              <Link key={href} href={href} onClick={() => shop.current?.close()}>
                {name}
              </Link>
            ))}
          </nav>
          {catalog ? (
            <nav className="menu-secondary" aria-label="Meer over MAUYI">
              {[brandLinks[1], brandLinks[2], serviceLinks[0]].map(([href, label]) => (
                <Link key={href} href={href} onClick={() => shop.current?.close()}>
                  {label}
                </Link>
              ))}
            </nav>
          ) : (
            <Link className="text-link" href="/shop" onClick={() => shop.current?.close()}>
              Vergelijk de producten
            </Link>
          )}
        </div>
      </dialog>
      <dialog
        ref={menu}
        id="ma-menu"
        className={'shop-sheet menu-sheet' + (catalog ? ' cn-menu' : '')}
        aria-label="Menu"
        onClick={(event) => {
          if (event.target === event.currentTarget) menu.current?.close()
        }}
      >
        <div className="sheet-content">
          <div className="sheet-head">
            <span>Menu</span>
            <button
              className="icon-control"
              type="button"
              aria-label="Menu sluiten"
              {...sheetControl('ma-menu', 'close')}
              onClick={() => menu.current?.close()}
            >
              <Close />
            </button>
          </div>
          {catalog && (
            <nav aria-label="Mobiele navigatie" className="ma-collection-menu">
              <Link href="/shop" prefetch={false} onClick={() => menu.current?.close()}>
                Alle producten
              </Link>
              {departments.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  prefetch={false}
                  onClick={() => menu.current?.close()}
                  aria-current={path === href ? 'page' : undefined}
                >
                  <CategoryThumb index={thumb(href)} />
                  {label}
                </Link>
              ))}
            </nav>
          )}
          {catalog && (
            <Link
              className="cn-build"
              href="/routine"
              onClick={() => menu.current?.close()}
            >
              <CategoryThumb index={thumb('/shop/haar')} />
              <span>
                Kies je routine<small>Gezicht, haar, lichaam en make-up</small>
              </span>
            </Link>
          )}
          <nav className="menu-main" aria-label={catalog ? 'Ontdek MAUYI' : 'Mobiele navigatie'}>
            {links([
              ...(catalog ? [['/keuzehulp', 'Keuzehulp']] : [['/shop', 'De collectie'], ...departments]),
              ...(catalog
                ? [['/routine/tint-kiezen', 'Je tint kiezen'], ...brandLinks.slice(1)]
                : [...productLinks, ...brandLinks]),
            ])}
          </nav>
          <nav className="menu-secondary" aria-label="Klantenservice">
            {links(serviceLinks)}
          </nav>
        </div>
      </dialog>
      <dialog
        ref={search}
        id="ma-search"
        className={'shop-sheet site-search' + (catalog ? ' cn-search' : '')}
        aria-labelledby="search-title"
        onClose={() => setQuery('')}
        onClick={(event) => {
          if (event.target === event.currentTarget) search.current?.close()
        }}
      >
        <div className="sheet-content">
          <div className="sheet-head">
            <label htmlFor="search-site" id="search-title">
              Zoeken op MAUYI
            </label>
            <button
              className="icon-control"
              aria-label="Zoeken sluiten"
              {...sheetControl('ma-search', 'close')}
              onClick={() => search.current?.close()}
            >
              <Close />
            </button>
          </div>
          <div className="search-field" data-private>
            <Search />
            <input
              type="search"
              value={query}
              id="search-site"
              autoComplete="off"
              placeholder={catalog ? 'Product, tint of vraag' : 'Zoek een product of onderwerp'}
              maxLength={240}
              enterKeyHint="go"
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.nativeEvent.isComposing) return
                if (event.key === 'Escape') {
                  event.preventDefault()
                  search.current?.close()
                }
                if (event.key === 'Enter' && matches.length) {
                  event.preventDefault()
                  search.current?.querySelector<HTMLAnchorElement>('.search-results a')?.click()
                }
              }}
            />
          </div>
          <p role="status">
            {words.length
              ? matches.length === 0
                ? 'Geen resultaten'
                : matches.length === 1
                  ? '1 resultaat'
                  : matches.length + ' resultaten'
              : 'Snel naar'}
          </p>
          <nav aria-label="Zoekresultaten" className="search-results">
            {matches.length
              ? matches.map(({ label, path, photo, variant, size }) => {
                  const [name, detail] = label.split(' · ')
                  if (path.includes('#vraag-')) {
                    return (
                      <a key={path} href={path} onClick={() => search.current?.close()}>
                        <span>{name}<small>Direct naar het antwoord</small></span>
                      </a>
                    )
                  }
                  const hint = size?.includes(' × ') ? size : path.startsWith('/routine/')
                    ? 'Keuzehulp'
                    : path.startsWith('/shop/')
                      ? 'Collectie'
                      : path.startsWith('/journal/')
                        ? 'Journal'
                        : ''
                  return (
                    <Link key={path} href={path} prefetch={false} onClick={() => search.current?.close()}>
                      {catalog && photo !== undefined && <ProductThumb photo={photo} />}
                      {catalog ? (
                        <span>
                          {name}
                          {(variant || detail || hint) && (
                            <small>{[variant, detail || hint].filter(Boolean).join(' · ')}</small>
                          )}
                        </span>
                      ) : (
                        label
                      )}
                    </Link>
                  )
                })
              : suggestions.map(([href, label]) => (
                  <Link key={href} href={href} prefetch={false} onClick={() => search.current?.close()}>
                    {catalog && thumb(href) >= 0 && <CategoryThumb index={thumb(href)} />}
                    {label}
                  </Link>
                ))}
          </nav>
          {words.length > 0 && !matches.length && (
            <p>
              <Link className="text-link" href="/community" onClick={() => search.current?.close()}>
                Stel ons je vraag
              </Link>
            </p>
          )}
          <Link className="text-link" href="/sitemap" onClick={() => search.current?.close()}>
            Alle pagina’s
          </Link>
        </div>
      </dialog>
      <Breadcrumbs path={path} />
      <span id="ma-inhoud" tabIndex={-1} />
    </>
  )
}
