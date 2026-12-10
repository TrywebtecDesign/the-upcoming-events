import { useEffect } from 'react'
import { px, HERO_IMAGE } from '../data/images'

export const SITE = 'The Upcoming Events'
// Production domain: canonical URLs, sitemap and structured data point here.
export const ORIGIN = 'https://www.theupcomingevents.com'
export const LOGO =
  'https://static.wixstatic.com/media/1bef45_2396a6243bab445281873002ff47354a~mv2.png/v1/crop/x_67,y_119,w_381,h_278/fill/w_290,h_212,al_c,q_90,enc_auto/logo.png'
const DEFAULT_TITLE = `${SITE} – Local Events & Things to Do Near You`

// Filled while prerendering (scripts/prerender.mjs reads it after each page renders).
export const ssr = { head: null }

const ORG = {
  '@type': 'Organization',
  '@id': `${ORIGIN}/#organization`,
  name: SITE,
  url: `${ORIGIN}/`,
  logo: LOGO,
  description:
    'The Upcoming Events lists concerts, festivals, markets, pop-ups, open houses and family events in cities across the United States.',
  areaServed: { '@type': 'Country', name: 'United States' },
}
const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  name: SITE,
  url: `${ORIGIN}/`,
  publisher: { '@id': `${ORIGIN}/#organization` },
  inLanguage: 'en-US',
}

// Breadcrumb trail for structured data: [['States', '/states'], ['Texas', '/states-1/texas']]
export const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: ORIGIN + path,
  })),
})

export const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
})

// A typed web page node linked to the site and organization.
export const webPage = (type, { name, path, description }) => ({
  '@type': type,
  '@id': `${ORIGIN}${path}#webpage`,
  url: ORIGIN + path,
  name,
  description,
  isPartOf: { '@id': `${ORIGIN}/#website` },
  about: { '@id': `${ORIGIN}/#organization` },
  inLanguage: 'en-US',
})

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function buildMeta({ title, fullTitle, description, path = '/', image, keywords, jsonLd, noindex = false, type = 'website' }) {
  const heroId = image || HERO_IMAGE
  return {
    title: fullTitle || (title ? `${title} | ${SITE}` : DEFAULT_TITLE),
    description,
    url: ORIGIN + (path === '/' ? '/' : path),
    image: px(heroId, 1200),
    heroId,
    keywords,
    noindex,
    type,
    graph: noindex ? null : [ORG, WEBSITE, ...[].concat(jsonLd || [])],
  }
}

// Head tags for one page. `preload` adds the hero image preload (prerendered HTML only).
export function headTags(m, { preload = false } = {}) {
  const t = [`<title>${esc(m.title)}</title>`]
  const meta = (k, v, attr = 'name') => t.push(`<meta data-seo ${attr}="${k}" content="${esc(v)}">`)
  const og = (k, v) => meta(k, v, 'property')
  const link = (attrs) => t.push(`<link data-seo ${attrs}>`)

  if (m.description) meta('description', m.description)
  if (m.keywords) meta('keywords', m.keywords)
  meta('robots', m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
  if (!m.noindex) {
    link(`rel="canonical" href="${esc(m.url)}"`)
    og('og:site_name', SITE)
    og('og:locale', 'en_US')
    og('og:type', m.type)
    og('og:title', m.title)
    if (m.description) og('og:description', m.description)
    og('og:url', m.url)
    og('og:image', m.image)
    og('og:image:width', '1200')
    meta('twitter:card', 'summary_large_image')
    meta('twitter:title', m.title)
    if (m.description) meta('twitter:description', m.description)
    meta('twitter:image', m.image)
  }
  if (preload) {
    // The hero photo is the largest paint: fetch the right size early on mobile and desktop.
    link(`rel="preload" as="image" href="${esc(px(m.heroId, 800))}" media="(max-width: 700px)" fetchpriority="high"`)
    link(`rel="preload" as="image" href="${esc(px(m.heroId, 1920))}" media="(min-width: 701px)" fetchpriority="high"`)
  }
  if (m.graph) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': m.graph }).replace(/</g, '\\u003c')
    t.push(`<script data-seo type="application/ld+json">${json}</script>`)
  }
  return t.join('\n    ')
}

// Sets title, description, canonical, Open Graph, Twitter and JSON-LD for the current page.
//   title     page title (" | The Upcoming Events" is added); fullTitle replaces the whole title
//   keywords  the page's focus keyword(s)
//   image     Pexels id of the page's hero photo (social card + preload)
//   jsonLd    schema.org node(s) for this page; Organization and WebSite are always included
export function useSeo(opts) {
  const meta = buildMeta(opts)
  if (typeof document === 'undefined') ssr.head = meta
  const key = JSON.stringify(meta)

  useEffect(() => {
    const m = JSON.parse(key)
    document.title = m.title
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    document.head.insertAdjacentHTML('beforeend', headTags(m).replace(/^<title>.*?<\/title>/, ''))
  }, [key])
}
