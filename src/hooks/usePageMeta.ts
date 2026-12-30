import { useEffect } from 'react'
import { canonicalFor, metaFor, siteUrl } from '../data/seo'

/** Finds a head tag by selector, creating it when the page has none. */
function upsert(selector: string, create: () => HTMLElement) {
  let element = document.head.querySelector<HTMLElement>(selector)
  if (!element) {
    element = create()
    document.head.appendChild(element)
  }
  return element
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  upsert(`meta[${attr}="${key}"]`, () => {
    const meta = document.createElement('meta')
    meta.setAttribute(attr, key)
    return meta
  }).setAttribute('content', content)
}

/**
 * Keeps title, description, canonical and share tags in step with the route.
 * The first load already carries them in the prerendered HTML.
 */
export function usePageMeta(pathname: string) {
  useEffect(() => {
    const page = metaFor(pathname)
    const url = page.noindex ? `${siteUrl}${pathname}` : canonicalFor(page)

    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'robots', page.noindex ? 'noindex' : 'index, follow')
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    upsert('link[rel="canonical"]', () => {
      const link = document.createElement('link')
      link.rel = 'canonical'
      return link
    }).setAttribute('href', url)
  }, [pathname])
}
