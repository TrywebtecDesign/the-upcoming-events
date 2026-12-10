import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import LocationPicker from '../components/LocationPicker'
import StayInLoop from '../components/StayInLoop'
import NotFound from './NotFound'
import { getState, citiesIn } from '../data/places'
import { px, stateHero, cityHero } from '../data/images'
import { IconArrow } from '../components/Icons'
import { ORIGIN, useSeo, webPage, breadcrumbs } from '../lib/seo'

export default function State() {
  const { state: slug } = useParams()
  const state = getState(slug)
  const cities = state ? citiesIn(slug) : []

  const path = `/states-1/${slug}`
  const desc = state
    ? `Things to do in ${state.name} this week: concerts, festivals, farmers markets, pop-ups and family events${cities.length ? ` in ${cities.map((c) => c.name).join(', ')}` : ''}.`
    : undefined
  useSeo({
    title: state ? `Events in ${state.name} – Things to Do This Week` : 'State not found',
    description: desc,
    keywords: state && `events in ${state.name}, things to do in ${state.name}`,
    path,
    image: state && stateHero(slug),
    // States without live cities yet stay out of search until they have events.
    noindex: !state || !cities.length,
    jsonLd: state && [
      {
        ...webPage('CollectionPage', { name: `Events in ${state.name}`, path, description: desc }),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: cities.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: `Things to do in ${c.name}`, url: `${ORIGIN}/cities/${c.slug}` })),
        },
      },
      breadcrumbs([['States', '/states'], [state.name, path]]),
    ],
  })

  if (!state) return <NotFound />

  return (
    <>
      <PageHero eyebrow={<Link to="/states" className="crumb">&larr; All states</Link>} title={`Events in ${state.name}`} image={stateHero(slug)} small>
        <p className="hero-sub">Don&rsquo;t miss out on the fun. Pick a city to see this week&rsquo;s featured events in {state.name}.</p>
        <LocationPicker initialState={slug} compact />
      </PageHero>
      <section className="section">
        <div className="container">
          {cities.length ? (
            <>
              <h2 className="h3">Cities in {state.name}</h2>
              <div className="city-grid">
                {cities.map((c) => {
                  return (
                    <Link key={c.slug} to={`/cities/${c.slug}`} className="city-card">
                      <img src={px(cityHero(c.slug), 600)} alt={`${c.name}, ${state.name}`} loading="lazy" decoding="async" width="600" height="400" />
                      <div className="city-card-body">
                        <h3>{c.name}</h3>
                        <span>5 featured events this week <IconArrow width={16} height={16} /></span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="empty">
              <h2 className="h3">Cities in {state.name} are on the way</h2>
              <p>We&rsquo;re adding events here now. Leave your email and we&rsquo;ll tell you when your city goes live.</p>
            </div>
          )}
        </div>
      </section>
      <StayInLoop source={`state-${slug}`} />
    </>
  )
}
