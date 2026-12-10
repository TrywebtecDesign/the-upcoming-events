import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import LocationPicker from '../components/LocationPicker'
import StayInLoop from '../components/StayInLoop'
import NotFound from './NotFound'
import { getState, citiesIn } from '../data/places'
import { featuredFor } from '../data/events'
import { px, STATES_IMAGE } from '../data/images'
import { IconArrow } from '../components/Icons'
import { useSeo } from '../lib/seo'

export default function State() {
  const { state: slug } = useParams()
  const state = getState(slug)
  const cities = state ? citiesIn(slug) : []

  useSeo({
    title: state ? `Events in ${state.name} – things to do this week` : 'State not found',
    description: state
      ? `Find things to do in ${state.name}: concerts, festivals, markets, pop-ups and family events by city, updated every week.`
      : undefined,
    path: `/states-1/${slug}`,
  })

  if (!state) return <NotFound />

  return (
    <>
      <PageHero eyebrow={<Link to="/states" className="crumb">&larr; All states</Link>} title={state.name} image={STATES_IMAGE} small>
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
                  const cover = featuredFor(c.slug)[0]
                  return (
                    <Link key={c.slug} to={`/cities/${c.slug}`} className="city-card">
                      <img src={px(cover.image, 600)} alt="" loading="lazy" />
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
