import { useEffect } from 'react'
import { brand } from '../data/site'

/** Sets the browser tab title; pass null on the home page to use the tagline. */
export function useDocumentTitle(page: string | null) {
  useEffect(() => {
    document.title = page
      ? `${page} · ${brand.name}`
      : `${brand.name} · ${brand.tagline.replace(/\.$/, '')}`
  }, [page])
}
