import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import LocationPicker from '../components/LocationPicker'
import { STATES, citiesIn } from '../data/places'
import { STATES_IMAGE } from '../data/images'
import { ORIGIN, useSeo, webPage, breadcrumbs } from '../lib/seo'

export default function States() {
  const desc = 'Browse local events by state and city. Find concerts, festivals, markets and things to do this week in all 50 states and Washington, DC.'
  useSeo({
    title: 'Events by State – Find Things to Do Near You',
    description: desc,
    keywords: 'events by state, things to do by city, local events USA',
    path: '/states',
    image: STATES_IMAGE,
    jsonLd: [
      {
        ...webPage('CollectionPage', { name: 'Events by state', path: '/states', description: desc }),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: STATES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: `Events in ${s.name}`, url: `${ORIGIN}/states-1/${s.slug}` })),
        },
      },
      breadcrumbs([['States', '/states']]),
    ],
  })

  const groups = STATES.reduce((acc, s) => {
    const letter = s.name[0]
    ;(acc[letter] ||= []).push(s)
    return acc
  }, {})

  return (
    <>
      <PageHero eyebrow="Explore events" title="Where are you headed?" image={STATES_IMAGE}>
        <p className="hero-sub">All 50 states and Washington, DC. Pick a state, then a city, and see this week&rsquo;s featured events.</p>
        <LocationPicker />
      </PageHero>
      <section className="section">
        <div className="container">
          <h2 className="h3">Browse all states</h2>
          <div className="state-groups">
            {Object.entries(groups).map(([letter, states]) => (
              <div key={letter} className="state-group">
                <span className="state-letter">{letter}</span>
                <ul>
                  {states.map((s) => {
                    const n = citiesIn(s.slug).length
                    return (
                      <li key={s.slug}>
                        <Link to={`/states-1/${s.slug}`}>
                          {s.name}
                          {n > 0 && <span className="count">{n} {n === 1 ? 'city' : 'cities'}</span>}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
