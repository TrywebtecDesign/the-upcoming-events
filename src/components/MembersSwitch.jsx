import { useState } from 'react'
import { useToday } from '../lib/today'
import { Link } from 'react-router-dom'
import { FaCheck, FaLock } from 'react-icons/fa6'
import { px, MEMBERS_PREVIEW_IMAGE } from '../data/images'
import { featuredFor, allFor } from '../data/events'
import { getCity } from '../data/places'
import { useAuth } from '../lib/store'

const BENEFITS = [
  { title: 'Every event, every city', text: 'Full lists for all the cities we cover, not just the weekly five.' },
  { title: 'Plan by date', text: 'A date calendar and filters to find something for tonight or next weekend.' },
  { title: 'Your picks first', text: 'Choose your favourite categories and see those events highlighted.' },
  { title: 'All the details', text: 'Times, venues, tickets, links and videos for every event.' },
]

// "What members get" (homepage): interactive Free visitor / Member switch
// that locks and unlocks a real sample event list for the chosen city.
export default function MembersSwitch({ city = 'reno' }) {
  const [member, setMember] = useState(true)
  const { user } = useAuth()
  const c = getCity(city)
  const day = useToday()
  const featuredIds = new Set(featuredFor(city, day).map((e) => e.id))
  const events = allFor(city, day).slice(0, 8)

  return (
    <section className="section">
      <div className="container m5">
        <div>
          <span className="eyebrow">What members get</span>
          <h2>See the difference for yourself</h2>
          <div className="m5-switch" role="radiogroup" aria-label="View as">
            <button role="radio" aria-checked={!member} className={!member ? 'on' : ''} onClick={() => setMember(false)}>Free visitor</button>
            <button role="radio" aria-checked={member} className={member ? 'on' : ''} onClick={() => setMember(true)}>Member</button>
          </div>
          <ul className="m5-points">
            {BENEFITS.map((b, i) => {
              const on = member || i === 0
              return (
                <li key={b.title} className={on ? '' : 'off'}>
                  {on ? <FaCheck /> : <FaLock />}
                  <div>
                    <strong>{!member && i === 0 ? '5 featured events per city' : b.title}</strong>
                    <span>{!member && i === 0 ? 'Picked by our team, refreshed weekly.' : b.text}</span>
                  </div>
                </li>
              )
            })}
          </ul>
          <div className="btn-pair">
            <Link to={user ? '/membership' : '/signup'} className="btn btn-primary btn-lg">Become a member, $19.99/yr</Link>
            <Link to="/membership" className="btn btn-outline btn-lg">How it works</Link>
          </div>
        </div>
        <div className="m5-preview" style={{ backgroundImage: `url(${px(MEMBERS_PREVIEW_IMAGE, 900)})` }}>
          <div className="m5-card">
            <div className="m5-card-head"><strong>{c.name} this week</strong><span>{member ? `${allFor(city, day).length} events` : `5 of ${allFor(city, day).length}`}</span></div>
            {events.map((e) => {
              const locked = !member && !featuredIds.has(e.id)
              return (
                <div key={e.id} className={`m5-row ${locked ? 'locked' : ''}`}>
                  <span className="m5-dot" />
                  <span>{locked ? 'Members-only event' : e.title}</span>
                  {locked && <FaLock />}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
