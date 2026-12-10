// Writes static HTML for every public page after `vite build`, so search engines and
// AI crawlers get the full content, meta tags and structured data without running JS.
// Also writes sitemap.xml, robots.txt and llms.txt. Run by `npm run build`.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const server = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const { render, ROUTES, EXTRA, ORIGIN, todayISO, CITY_LINKS, FAQ } = server
const day = todayISO()

// Client-only routes (account, event details, concepts) get the plain shell.
fs.writeFileSync(path.join(dist, 'app.html'), template)

const fileFor = (url) => (url === '/' ? 'index.html' : url === '/404' ? '404.html' : `${url.slice(1)}.html`)
let count = 0
for (const url of [...ROUTES.map(([u]) => u), ...EXTRA]) {
  const { html, head } = render(url)
  const page = template
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, `${head}\n    <meta name="build-date" content="${day}" />`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  const file = path.join(dist, fileFor(url))
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page)
  count++
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(([u, p]) => `  <url><loc>${ORIGIN}${u === '/' ? '/' : u}</loc><lastmod>${day}</lastmod><priority>${p.toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)

const robots = `# Search engines and AI assistants are welcome to read and cite public pages.
User-agent: *
Allow: /
Disallow: /account
Disallow: /organizer
Disallow: /concepts

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${ORIGIN}/sitemap.xml
`
fs.writeFileSync(path.join(dist, 'robots.txt'), robots)

const llms = `# The Upcoming Events

> The Upcoming Events is a U.S. local events website. It lists concerts, festivals, farmers markets, pop-ups, open houses, family days and other things to do in cities across all 50 states and Washington, DC. Anyone can see five featured events per city each week for free; a membership ($19.99 per year) shows every event with date and category filters. Organizers list events for free.

## Main pages

- [Home](${ORIGIN}/): find things to do this week by city
- [Events by state](${ORIGIN}/states): every state and city covered
- [Membership](${ORIGIN}/membership): what members get, price and FAQ
- [Submit an event](${ORIGIN}/event-submission): free event listing for organizers
- [About](${ORIGIN}/about): mission and values
- [Contact](${ORIGIN}/contact-us)

## Things to do by city

${CITY_LINKS.map(([name, url]) => `- [Things to do in ${name} this week](${ORIGIN}${url})`).join('\n')}

## Frequently asked questions

${FAQ.map((f) => `- **${f.q}** ${f.a}`).join('\n')}
`
fs.writeFileSync(path.join(dist, 'llms.txt'), llms)

fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`prerendered ${count} pages, sitemap with ${ROUTES.length} URLs, robots.txt, llms.txt (${day})`)
