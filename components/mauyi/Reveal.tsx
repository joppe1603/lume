'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/** Adds `is-in` to every [data-reveal] element once it scrolls into view. Without JS everything stays visible. */
export default function RevealRoot() {
  const pathname = usePathname()
  useEffect(() => {
    const root = document.documentElement
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.classList.add('mx-js')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target) }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    const els = document.querySelectorAll('[data-reveal]:not(.is-in)')
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
  return null
}
