import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import { getEvent, formatDate } from '../data/events'
import { getCity, getState } from '../data/places'
import { rbg } from '../data/images'
import { useAuth } from '../lib/store'
import { useSeo } from '../lib/seo'
import { useToday } from '../lib/today'
import { IconCalendar, IconClock, IconPin, IconTicket, IconGlobe, IconLock, IconUser } from '../components/Icons'

// Event detail pages are members-only (blueprint §10).
export default function Event() {
  const { id } = useParams()
  const event = getEvent(id, useToday())
  const { user } = useAuth()
  useSeo({ title: event?.title || 'Event', noindex: true })

  if (!event) return <NotFound />
  const city = getCity(event.city)
  const state = getState(city.state)

  if (!user?.member) {
    return (
      <section className="section">
        <div className="container narrow center gate">
          <IconLock width={36} height={36} />
          <h1 className="h2">This event is for members</h1>
          <p>Members see full details, tickets and links for every event in {city.name} and every other city we cover.</p>
          <div className="btn-pair center">
            <Link to={user ? '/membership' : '/signup'} className="btn btn-primary">{user ? 'Unlock full access' : 'Sign up'}</Link>
            {!user && <Link to="/login" className="btn btn-outline">Log in</Link>}
          </div>
          <p><Link to={`/cities/${city.slug}`} className="text-link">Back to {city.name}&rsquo;s featured events</Link></p>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="event-hero rbg" style={rbg(event.image, 1600)}>
        <div className="page-hero-overlay" />
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to={`/states-1/${state.slug}`}>{state.name}</Link> / <Link to={`/cities/${city.slug}`}>{city.name}</Link>
          </nav>
          <span className="tag">{event.category}</span>
          <h1>{event.title}</h1>
          <p className="hero-sub">
            {formatDate(event.date, { weekday: 'long', month: 'long', day: 'numeric' })} at {event.time} · {event.venue}, {city.name}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container event-layout">
          <div>
            <h2 className="h3">About this event</h2>
            <p className="lead">{event.description}</p>
            <p>
              Hosted by {event.organizer}. Bring friends, arrive early for the best spot, and check the organizer&rsquo;s
              page for any last-minute changes.
            </p>
            <h3 className="mt">Sponsors</h3>
            <p className="muted">Sponsor logos and the event video appear here when the organizer adds them.</p>
          </div>
          <aside className="aside-card event-facts">
            <p><IconCalendar /> {formatDate(event.date, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
            <p><IconClock /> {event.time}</p>
            <p><IconPin /> {event.venue}<br /><span className="muted">{event.area}</span></p>
            <p><IconTicket /> {event.price}</p>
            <p><IconUser /> {event.organizer}</p>
            {event.tickets && <a href={event.tickets} className="btn btn-primary btn-block">Get tickets</a>}
            <a href={event.website} className="btn btn-outline btn-block"><IconGlobe width={18} height={18} /> Event website</a>
          </aside>
        </div>
      </section>
    </>
  )
}
