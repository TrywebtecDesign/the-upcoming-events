import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import LocationPicker from '../components/LocationPicker'
import { STATES, citiesIn } from '../data/places'
import { STATES_IMAGE } from '../data/images'
import { useSeo } from '../lib/seo'

export default function States() {
  useSeo({
    title: 'Explore events by state',
    description: 'Pick a state and city to see what’s happening this week. Events in all 50 states and Washington, DC.',
    path: '/states',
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
