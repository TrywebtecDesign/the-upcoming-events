import { useState } from 'react'
import { Link } from 'react-router-dom'
import LocationPicker from '../components/LocationPicker'
import { EventCard } from '../components/EventCard'
import LoopAndOrganizers from '../components/LoopAndOrganizers'
import { IconArrow, IconCheck, IconLock, IconLayers, IconCalendar, IconHeart, IconGlobe } from '../components/Icons'
import { featuredFor, lockedCount } from '../data/events'
import { DEFAULT_CITY, getCity } from '../data/places'
import { HIGHLIGHT_CATEGORIES } from '../data/categories'
import { px, cityHero, HERO_IMAGE, WHY_IMAGE, MEMBERS_IMAGE } from '../data/images'
import { useSeo } from '../lib/seo'
import { useAuth } from '../lib/store'

const QUICK_CITIES = ['reno', 'las-vegas', 'tampa', 'austin', 'nashville', 'bend', 'chicago', 'san-diego']

export default function Home() {
  const [city, setCity] = useState(DEFAULT_CITY)
  const { user } = useAuth()
  const events = featuredFor(city)
  const c = getCity(city)

  useSeo({
    description:
      'Find local events near you: concerts, festivals, pop-ups, open houses, markets and family events in cities across the United States, all in one place.',
    path: '/',
  })

  return (
    <>
      {/* 1. Hero */}
      <section className="hero" style={{ backgroundImage: `url(${px(HERO_IMAGE, 1920)})` }}>
        <div className="hero-overlay" />
        <div className="container hero-inner">
          <span className="eyebrow eyebrow-light">Live events in 450+ U.S. cities</span>
          <h1>
            Everything happening in your city, <span className="hl">in one place.</span>
          </h1>
          <p className="hero-sub">Concerts and festivals, plus the pop-ups, open houses, markets and family days that never make it into your feed.</p>
          <LocationPicker />
          <div className="hero-ctas">
            {user ? (
              <Link to={user.member ? '/account' : '/membership'} className="btn btn-primary btn-lg">
                {user.member ? 'My account' : 'Unlock full access'}
              </Link>
            ) : (
              <>
                <Link to="/signup" className="btn btn-primary btn-lg">Sign up</Link>
                <span className="hero-login">Already a member? <Link to="/login">Log in</Link></span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 2. Featured this week */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Featured this week</span>
              <h2>What&rsquo;s on in {c.name}</h2>
            </div>
            <Link to={`/cities/${city}`} className="text-link">See {c.name} <IconArrow width={16} height={16} /></Link>
          </div>
          <div className="chip-row" role="tablist" aria-label="Choose a city">
            {QUICK_CITIES.map((slug) => (
              <button
                key={slug}
                role="tab"
                aria-selected={slug === city}
                className={`chip ${slug === city ? 'is-active' : ''}`}
                onClick={() => setCity(slug)}
              >
                {getCity(slug).name}
              </button>
            ))}
            <Link to="/states" className="chip chip-ghost">More cities <IconArrow width={14} height={14} /></Link>
          </div>
          <div className="featured-grid">
            {events.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
            <div className="more-card" style={{ backgroundImage: `url(${px(cityHero(city), 900)})` }}>
              <IconLock width={28} height={28} />
              <p className="more-num">+{lockedCount(city)}</p>
              <p>more events in {c.name} for members</p>
              {user ? (
                <Link to={user.member ? `/cities/${city}` : '/membership'} className="btn btn-primary btn-sm">
                  {user.member ? 'See them all' : 'Unlock access'}
                </Link>
              ) : (
                <Link to="/login" className="btn btn-primary btn-sm">Log in for more events</Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. The problem, solved */}
      <section className="section section-soft">
        <div className="container why">
          <div className="why-media">
            <img src={px(WHY_IMAGE, 1000)} alt="Shoppers at a local outdoor market" loading="lazy" />
            <div className="why-badge">
              <span className="why-badge-num">42</span>
              <span>kinds of events, from pop-ups and open houses to concerts</span>
            </div>
          </div>
          <div>
            <span className="eyebrow">Why The Upcoming Events</span>
            <h2>Too many sites. Posts buried by the algorithm. <span className="hl-ink">Now it&rsquo;s one place.</span></h2>
            <p className="lead">
              Finding something to do shouldn&rsquo;t mean checking five apps and hoping your feed shows you the good stuff.
              We gather what&rsquo;s happening in your city into one list, sorted by date.
            </p>
            <p>
              And we don&rsquo;t stop at concerts and festivals. If it has a location, a date and a time, it belongs here:
              the pop-up down the street, Sunday&rsquo;s open house, the kids&rsquo; science morning.
            </p>
            <div className="compare">
            <div className="compare-col compare-bad">
              <h3>Without us</h3>
              <ul>
                <li>Scroll Facebook, Instagram and TikTok</li>
                <li>Check venue and ticket sites one by one</li>
                <li>Hear about the best pop-up the day after</li>
              </ul>
            </div>
            <div className="compare-col compare-good">
              <h3>With us</h3>
              <ul>
                <li><IconCheck width={18} height={18} /> One list per city, by date</li>
                <li><IconCheck width={18} height={18} /> Every kind of event, not just tickets</li>
                <li><IconCheck width={18} height={18} /> Your favourite categories first</li>
              </ul>
            </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="cat-cloud" aria-label="Types of events">
            {HIGHLIGHT_CATEGORIES.map((cat) => (
              <span key={cat} className="cat-pill">{cat}</span>
            ))}
            <span className="cat-pill cat-more">+30 more</span>
          </div>
        </div>
      </section>

      {/* 4. What members get */}
      <section className="section">
        <div className="container members">
          <div className="members-copy">
            <span className="eyebrow">Membership</span>
            <h2>What members get</h2>
            <div className="benefits">
              <div className="benefit"><IconGlobe /><div><h3>Every event, every city</h3><p>Full lists for all the cities we cover, not just the weekly five.</p></div></div>
              <div className="benefit"><IconCalendar /><div><h3>Plan by date</h3><p>A date calendar and filters to find something for tonight or next weekend.</p></div></div>
              <div className="benefit"><IconHeart /><div><h3>Your picks first</h3><p>Choose your favourite categories and see those events highlighted.</p></div></div>
              <div className="benefit"><IconLayers /><div><h3>All the details</h3><p>Times, venues, tickets, links and videos for every event.</p></div></div>
            </div>
          </div>
          <div className="members-visual">
            <img src={px(MEMBERS_IMAGE, 900)} alt="A member checking events on her phone in the city" loading="lazy" />
            <div className="price-card">
              <span className="price-label">Full access</span>
              <p className="price-big"><sup>$</sup>19.99<span>/year</span></p>
              <p className="price-note">Less than a movie ticket. Cancel anytime.</p>
              <Link to={user ? '/membership' : '/signup'} className="btn btn-primary btn-block btn-lg">Sign up</Link>
              <Link to="/membership" className="text-link center">How membership works</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5 + 6. Stay in the loop and organizers, one section */}
      <LoopAndOrganizers />

    </>
  )
}
