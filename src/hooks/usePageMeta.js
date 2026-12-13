import { useEffect } from 'react'
import { SITE_META } from '../data/navigation'

/**
 * Updates document title, meta description, Open Graph tags, and canonical URL per route.
 */
export function usePageMeta(title, description, path = '/') {
  useEffect(() => {
    document.title = title

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector)
      if (el && value) el.setAttribute(attr, value)
    }

    const canonicalHref = `${SITE_META.siteUrl}${path === '/' ? '' : path}`

    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', canonicalHref)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalHref)
  }, [title, description, path])
}
