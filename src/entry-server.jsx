// Build-time renderer used by scripts/prerender.mjs to write static HTML for every public page.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'
import { ssr, headTags, ORIGIN } from './lib/seo'
import { STATES, CITIES, citiesIn } from './data/places'
import { todayISO } from './data/events'

export { ORIGIN, todayISO }

// Indexable pages, with sitemap priority.
export const ROUTES = [
  ['/', 1.0],
  ['/states', 0.9],
  ...STATES.filter((s) => citiesIn(s.slug).length).map((s) => [`/states-1/${s.slug}`, 0.8]),
  ...CITIES.map((c) => [`/cities/${c.slug}`, 0.8]),
  ['/membership', 0.7],
  ['/event-submission', 0.6],
  ['/about', 0.5],
  ['/contact-us', 0.4],
  ['/privacy-policy', 0.2],
  ['/terms-of-use', 0.2],
]
// Prerendered too, but kept out of the sitemap (noindex).
export const EXTRA = [...STATES.filter((s) => !citiesIn(s.slug).length).map((s) => `/states-1/${s.slug}`), '/404']

export function render(url) {
  ssr.head = null
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  return { html, head: ssr.head && headTags(ssr.head, { preload: true }), meta: ssr.head }
}

// For llms.txt
export { FAQ } from './components/Faq'
export const CITY_LINKS = CITIES.map((c) => [`${c.name}, ${STATES.find((s) => s.slug === c.state)?.name}`, `/cities/${c.slug}`])
