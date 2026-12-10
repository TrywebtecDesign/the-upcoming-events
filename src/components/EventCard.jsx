import { useNavigate } from 'react-router-dom'
import { px } from '../data/images'
import { dateParts, formatDate } from '../data/events'
import { getCity } from '../data/places'
import { useAuth } from '../lib/store'
import { usePopup } from './Popup'
import { IconPin, IconClock, IconHeart } from './Icons'

// Event pages are members-only. Non-members who click get the sign-up pop-up.
function useOpenEvent(event) {
  const { user } = useAuth()
  const { trigger } = usePopup()
  const navigate = useNavigate()
  return () => (user?.member ? navigate(`/events/${event.id}`) : trigger(true))
}

// Describes the photo for screen readers and image search: event, type and city.
const eventAlt = (e) => `${e.title}, ${e.category.toLowerCase()} event in ${getCity(e.city)?.name}`

export function EventCard({ event, showCity = false }) {
  const open = useOpenEvent(event)
  const { day, month } = dateParts(event.date)
  return (
    <article className="event-card">
      <button className="event-card-link" onClick={open} aria-label={`${event.title}, ${formatDate(event.date)}`}>
        <div className="event-card-media">
          <img src={px(event.image, 600)} alt={eventAlt(event)} loading="lazy" decoding="async" width="600" height="400" />
          <span className="date-badge"><b>{day}</b>{month}</span>
          <span className="tag">{event.category}</span>
        </div>
        <div className="event-card-body">
          <h3>{event.title}</h3>
          <p className="meta"><IconClock width={16} height={16} /> {formatDate(event.date)} · {event.time}</p>
          <p className="meta"><IconPin width={16} height={16} /> {event.venue}{showCity ? `, ${getCity(event.city)?.name}` : ''}</p>
          <span className={`price ${event.price === 'Free' ? 'free' : ''}`}>{event.price}</span>
        </div>
      </button>
    </article>
  )
}

export function EventRow({ event, highlight = false }) {
  const open = useOpenEvent(event)
  const { day, month, weekday } = dateParts(event.date)
  return (
    <article className={`event-row ${highlight ? 'is-fav' : ''}`}>
      <button className="event-row-link" onClick={open}>
        <div className="row-date"><span>{weekday}</span><b>{day}</b><span>{month}</span></div>
        <img src={px(event.image, 400)} alt={eventAlt(event)} loading="lazy" decoding="async" width="400" height="300" />
        <div className="row-body">
          <span className="tag tag-inline">{event.category}</span>
          {highlight && <span className="fav-flag"><IconHeart width={14} height={14} /> Your pick</span>}
          <h3>{event.title}</h3>
          <p className="meta"><IconClock width={16} height={16} /> {event.time} <span className="dot">·</span> <IconPin width={16} height={16} /> {event.venue}, {event.area}</p>
          <p className="row-desc">{event.description}</p>
        </div>
        <span className={`price ${event.price === 'Free' ? 'free' : ''}`}>{event.price}</span>
      </button>
    </article>
  )
}
