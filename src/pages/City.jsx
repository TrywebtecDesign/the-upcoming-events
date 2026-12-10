import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { EventRow } from '../components/EventCard'
import LocationPicker from '../components/LocationPicker'
import StayInLoop from '../components/StayInLoop'
import NotFound from './NotFound'
import { IconLock, IconCheck } from '../components/Icons'
import { getCity, getState } from '../data/places'
import { allFor, featuredFor, lockedCount, nextDays, dateParts, formatDate } from '../data/events'
import { CATEGORIES } from '../data/categories'
import { px, cityHero } from '../data/images'
import { useSeo } from '../lib/seo'
import { useAuth } from '../lib/store'

export default function City() {
  const { city: slug } = useParams()
  const city = getCity(slug)
  const { user } = useAuth()
  const featured = useMemo(() => (city ? featuredFor(slug) : []), [city, slug])

  const jsonLd = useMemo(
    () =>
      city && {
        '@context': 'https://schema.org',
        '@graph': featured.map((e) => ({
          '@type': 'Event',
          name: e.title,
          startDate: e.date,
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: { '@type': 'Place', name: e.venue, address: e.area },
          image: px(e.image, 1200),
          description: e.description,
          isAccessibleForFree: e.price === 'Free',
        })),
      },
    [city, featured],
  )

  useSeo({
    title: city ? `Things to do in ${city.name} this week` : 'City not found',
    description: city
      ? `What's on in ${city.name} this week: ${featured.map((e) => e.title).slice(0, 3).join(', ')} and more local events.`
      : undefined,
    path: `/cities/${slug}`,
    jsonLd,
  })

  if (!city) return <NotFound />
  const state = getState(city.state)
  const first = formatDate(featured[0].date, { weekday: 'long' })

  return (
    <>
      <section className="city-hero" style={{ backgroundImage: `url(${px(cityHero(slug), 1600)})` }}>
        <div className="page-hero-overlay" />
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/states">States</Link> / <Link to={`/states-1/${state.slug}`}>{state.name}</Link> / <span>{city.name}</span>
          </nav>
          <h1>Things to do in {city.name} this week</h1>
          <p className="hero-sub answer">
            This week in {city.name}: {featured[0].title} on {first}, {featured[1].title} and {featured.length - 2} more featured events. Members see
            all {featured.length + lockedCount(slug)} upcoming events, with filters by date and category.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container city-layout">
          <div className="city-main">
            {user?.member ? (
              <MemberList slug={slug} favorites={user.favorites} />
            ) : (
              <>
                <div className="section-head">
                  <div>
                    <span className="eyebrow">Featured this week</span>
                    <h2 className="h3">5 events we picked for {city.name}</h2>
                  </div>
                </div>
                <div className="event-list">
                  {featured.map((e) => (
                    <EventRow key={e.id} event={e} />
                  ))}
                </div>
                <LockedTeaser slug={slug} cityName={city.name} />
              </>
            )}
          </div>
          <aside className="city-aside">
            <div className="aside-card">
              <h3>About {city.name}</h3>
              <p>{city.intro}</p>
            </div>
            {!user?.member && (
              <div className="aside-card aside-cta">
                <h3>See every event in {city.name}</h3>
                <ul className="checklist">
                  <li><IconCheck /> Full list, sorted by date</li>
                  <li><IconCheck /> Filter by category</li>
                  <li><IconCheck /> Event details and tickets</li>
                </ul>
                <Link to={user ? '/membership' : '/signup'} className="btn btn-primary btn-block">
                  {user ? 'Unlock full access' : 'Sign up'}
                </Link>
                {!user && <p className="small center aside-login">Already a member? <Link to="/login">Log in</Link></p>}
              </div>
            )}
            <div className="aside-card">
              <h3>Another city?</h3>
              <LocationPicker key={slug} initialState={state.slug} initialCity={slug} compact />
            </div>
          </aside>
        </div>
      </section>
      <StayInLoop source={`city-${slug}`} />
    </>
  )
}

function LockedTeaser({ slug, cityName }) {
  const { user } = useAuth()
  const more = lockedCount(slug)
  return (
    <div className="locked">
      <div className="locked-ghosts" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="ghost-row">
            <div className="ghost-date" />
            <div className="ghost-img" />
            <div className="ghost-lines"><span /><span /><span /></div>
          </div>
        ))}
      </div>
      <div className="locked-cta">
        <IconLock width={28} height={28} />
        <h3>{more} more events in {cityName}</h3>
        <p>Members see every event in every city, with a date calendar and filters.</p>
        {user ? (
          <Link to="/membership" className="btn btn-primary">Unlock full access, $19.99/year</Link>
        ) : (
          <div className="btn-pair">
            <Link to="/login" className="btn btn-primary">Log in for more</Link>
            <Link to="/signup" className="btn btn-outline">Sign up</Link>
          </div>
        )}
      </div>
    </div>
  )
}

function MemberList({ slug, favorites = [] }) {
  const days = nextDays(21)
  const [day, setDay] = useState('')
  const [cat, setCat] = useState('')
  const [picksOnly, setPicksOnly] = useState(false)
  const all = allFor(slug)
  const counts = all.reduce((acc, e) => ({ ...acc, [e.date]: (acc[e.date] || 0) + 1 }), {})

  const list = all.filter(
    (e) =>
      (!day || e.date === day) &&
      (!cat || e.category === cat) &&
      (!picksOnly || favorites.includes(e.category)),
  )

  return (
    <>
      <div className="section-head">
        <div>
          <span className="eyebrow">Member view</span>
          <h2 className="h3">All upcoming events ({all.length})</h2>
        </div>
      </div>
      <div className="date-strip" role="tablist" aria-label="Pick a date">
        <button role="tab" aria-selected={!day} className={`date-pill ${!day ? 'is-active' : ''}`} onClick={() => setDay('')}>
          <span>All</span><b>&bull;</b><span>dates</span>
        </button>
        {days.map((d) => {
          const p = dateParts(d)
          return (
            <button
              key={d}
              role="tab"
              aria-selected={day === d}
              className={`date-pill ${day === d ? 'is-active' : ''} ${counts[d] ? '' : 'is-empty'}`}
              onClick={() => setDay(d)}
              disabled={!counts[d]}
            >
              <span>{p.weekday}</span><b>{p.day}</b><span>{counts[d] ? `${counts[d]} event${counts[d] > 1 ? 's' : ''}` : p.month}</span>
            </button>
          )
        })}
      </div>
      <div className="filters">
        <label className="field field-inline">
          <span>Category</span>
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        {favorites.length > 0 ? (
          <label className="toggle">
            <input type="checkbox" checked={picksOnly} onChange={(e) => setPicksOnly(e.target.checked)} />
            <span>Only my picks ({favorites.join(', ')})</span>
          </label>
        ) : (
          <Link to="/account" className="text-link">Pick your favourite categories</Link>
        )}
      </div>
      <div className="event-list">
        {list.map((e) => (
          <EventRow key={e.id} event={e} highlight={favorites.includes(e.category)} />
        ))}
        {!list.length && <p className="empty">No events match those filters. Try another date or category.</p>}
      </div>
    </>
  )
}
