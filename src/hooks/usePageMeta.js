import { useEffect } from 'react'

export const SITE = 'https://tutorista.vercel.app'
const DEFAULT_TITLE = 'Tutorista | Tested online tutors, fair fees'

// Set or create one <meta>/<link> tag in <head>.
function setTag(selector, make, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) { el = make(); document.head.appendChild(el) }
  el.setAttribute(attr, value)
}
const meta = (key, name) => () => Object.assign(document.createElement('meta'), { [key]: name })

// Title, description, canonical URL and share tags for the current page, so search
// engines and link previews see each page as its own.
export function usePageMeta({ title, desc } = {}) {
  useEffect(() => {
    const full = title ? `${title} | Tutorista` : DEFAULT_TITLE
    const url = SITE + (location.pathname === '/' ? '/' : location.pathname.replace(/\/$/, ''))
    document.title = full
    if (desc) {
      setTag('meta[name="description"]', meta('name', 'description'), 'content', desc)
      setTag('meta[property="og:description"]', () => { const m = document.createElement('meta'); m.setAttribute('property', 'og:description'); return m }, 'content', desc)
      setTag('meta[name="twitter:description"]', meta('name', 'twitter:description'), 'content', desc)
    }
    setTag('meta[property="og:title"]', () => { const m = document.createElement('meta'); m.setAttribute('property', 'og:title'); return m }, 'content', full)
    setTag('meta[name="twitter:title"]', meta('name', 'twitter:title'), 'content', full)
    setTag('meta[property="og:url"]', () => { const m = document.createElement('meta'); m.setAttribute('property', 'og:url'); return m }, 'content', url)
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url)
  }, [title, desc])
}

// Structured data for one page (FAQ answers and the like), removed when the page goes.
export function useJsonLd(id, data) {
  const json = data ? JSON.stringify(data) : ''
  useEffect(() => {
    if (!json) return
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = `ld-${id}`
    el.textContent = json
    document.head.appendChild(el)
    return () => el.remove()
  }, [id, json])
}

export const faqLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})
