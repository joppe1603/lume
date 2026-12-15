'use client'

import Link from 'next/link'
import { matchesPage, searchTerms } from '@/lib/page-search'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'
import { JELLY_URL } from '@/lib/jelly'
import Breadcrumbs from '../Breadcrumbs'
import { LaunchButton } from './LaunchPanel'
import { Bag, Close, Menu, Search } from './icons'

const productLinks = [
  [JELLY_URL, 'Jelly Serum'],
  ['/ingredients', 'Ingrediënten'],
  ['/routine', 'Routine'],
]
const extrasLinks = [
  ['/products/reinigingsmelk', 'Reinigingsmelk'],
  ['/products/dagcreme', 'Dagcrème'],
]
const brandLinks = [
  ['/serumtest', 'Serumtest'],
  ['/journal', 'Journal'],
  ['/waarom-mauyi', 'Over MAUYI'],
]
const serviceLinks = [
  [JELLY_URL + '?set=duo&via=menu', 'Jelly Serum voor twee'],
  [JELLY_URL + '?set=trio&via=menu', 'Jelly Serum voor drie'],
  [JELLY_URL + '?extra=both&via=menu', 'De complete routine'],
  ['/faq', 'Veelgestelde vragen'],
  ['/community', 'Contact'],
  ['/retourbeleid', 'Verzending en retour'],
]
type SearchPage = { path: string; label: string }

export default function Navigation({ sales, pages }: { sales: boolean; pages: SearchPage[] }) {
  const path = usePathname()
  const menu = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLDialogElement>(null)
  const shop = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const words = searchTerms(query)
  const matches = pages.filter((page) => matchesPage(page, words))
  const suggestions = [...productLinks, ...extrasLinks, ...brandLinks.slice(0, 2), ...serviceLinks]

  function links(items: string[][]) {
    return items.map(([href, label]) => (
      <Link
        key={href}
        href={href}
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
          <Link href="/retourbeleid#bezorging">Bezorging in Nederland inbegrepen</Link>
        ) : (
          <LaunchButton source="aankondiging" className="notice-link">
            Binnenkort verkrijgbaar <span>Houd me op de hoogte</span>
          </LaunchButton>
        )}
      </div>
      <header className="masthead">
        <div className="masthead-inner">
          <button
            type="button"
            className="icon-control mobile-trigger"
            aria-label="Menu openen"
            aria-haspopup="dialog"
            onClick={(event) => {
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
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true })
                shop.current?.showModal()
              }}
            >
              Shop
            </button>
            {links(productLinks)}
          </nav>
          <Link href="/" className="wordmark" aria-label="MAUYI, home">
            <img src="/icon.svg" width="31" height="31" alt="" />
            MAUYI
          </Link>
          <div className="site-tools">
            <nav className="main-links" aria-label="Ontdekken">
              {links(brandLinks)}
            </nav>
            <button
              type="button"
              className="icon-control"
              aria-label="Zoeken"
              aria-haspopup="dialog"
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true })
                search.current?.showModal()
                search.current?.querySelector('input')?.focus()
              }}
            >
              <Search />
            </button>
            {sales && (
              <a className="icon-control" aria-label="Winkelmand" href="/kassa/winkelmand">
                <Bag />
              </a>
            )}
          </div>
        </div>
      </header>
      <dialog
        ref={shop}
        className="shop-sheet menu-sheet shop-collection"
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
              onClick={() => shop.current?.close()}
            >
              <Close />
            </button>
          </div>
          <nav aria-label="Producten en sets">
            {[
              [JELLY_URL, 'Jelly Serum', '30 ml · €52', 'flacon-en-doos'],
              ['/products/reinigingsmelk', 'Reinigingsmelk', '190 ml · €26 bij je serum', 'reinigingsmelk'],
              ['/products/dagcreme', 'Dagcrème', '50 ml · €36 bij je serum', 'dagcreme-pomp'],
              [JELLY_URL + '?extra=both&via=menu', 'De complete routine', 'Alle drie · €110', 'routine-set'],
              [JELLY_URL + '?set=duo&via=menu', 'Jelly Serum voor twee', '2 × 30 ml · €94', 'duo'],
              [JELLY_URL + '?set=trio&via=menu', 'Jelly Serum voor drie', '3 × 30 ml · €132', 'trio'],
            ].map(([href, name, price, image]) => (
              <Link
                className="shop-collection-link"
                key={href}
                href={href}
                onClick={() => shop.current?.close()}
              >
                <Image src={'/jelly/' + image + '.webp'} width={86} height={95} alt="" sizes="86px" />
                <span>
                  {name}
                  <small>{price}</small>
                </span>
              </Link>
            ))}
          </nav>
          <Link className="text-link" href="/#jouw-routine" onClick={() => shop.current?.close()}>
            Welke producten passen bij mijn routine?
          </Link>
        </div>
      </dialog>
      <dialog
        ref={menu}
        className="shop-sheet menu-sheet"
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
              onClick={() => menu.current?.close()}
            >
              <Close />
            </button>
          </div>
          <nav className="menu-main" aria-label="Mobiele navigatie">
            {links([productLinks[0], ...extrasLinks, ...productLinks.slice(1), ...brandLinks])}
          </nav>
          <nav className="menu-secondary" aria-label="Klantenservice">
            {links(serviceLinks)}
          </nav>
          <Link href={JELLY_URL + '?via=menu'} onClick={() => menu.current?.close()} className="menu-product">
            <Image
              src="/jelly/in-de-hand.webp"
              width={94}
              height={94}
              sizes="110px"
              loading="eager"
              fetchPriority="low"
              alt=""
            />
            <span>
              Jelly Serum <small>Bekijk de flacon van 30 ml</small>
            </span>
          </Link>
        </div>
      </dialog>
      <dialog
        ref={search}
        className="shop-sheet site-search"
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
              placeholder="Zoek een product of onderwerp"
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== 'Escape' || event.nativeEvent.isComposing) return
                event.preventDefault()
                search.current?.close()
              }}
            />
          </div>
          <p role="status">
            {words.length
              ? matches.length === 1
                ? '1 resultaat'
                : matches.length + ' resultaten'
              : 'Snel naar'}
          </p>
          <nav aria-label="Zoekresultaten" className="search-results">
            {words.length
              ? matches.map(({ label, path }) => (
                  <Link key={path} href={path} onClick={() => search.current?.close()}>
                    {label}
                  </Link>
                ))
              : suggestions.map(([href, label]) => (
                  <Link key={href} href={href} onClick={() => search.current?.close()}>
                    {label}
                  </Link>
                ))}
          </nav>
          {!matches.length && (
            <p>
              Probeer een ander woord, of{' '}
              <Link className="text-link" href="/community" onClick={() => search.current?.close()}>
                stel ons je vraag
              </Link>
              .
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
