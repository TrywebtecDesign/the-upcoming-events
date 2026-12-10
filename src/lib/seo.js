import { useEffect } from 'react'

const SITE = 'The Upcoming Events'
const ORIGIN = 'https://www.theupcomingevents.com'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

// Sets title, description, canonical and optional JSON-LD for the current page.
export function useSeo({ title, description, path, jsonLd, noindex = false }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} – Find what's happening in your city`
    if (description) {
      setMeta('name', 'description', description)
      setMeta('property', 'og:description', description)
    }
    setMeta('property', 'og:title', document.title)
    setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow')

    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = ORIGIN + (path ?? window.location.pathname)

    let script = document.getElementById('jsonld')
    if (jsonLd) {
      if (!script) {
        script = document.createElement('script')
        script.type = 'application/ld+json'
        script.id = 'jsonld'
        document.head.appendChild(script)
      }
      script.textContent = JSON.stringify(jsonLd)
    } else if (script) {
      script.remove()
    }
  }, [title, description, path, jsonLd, noindex])
}
