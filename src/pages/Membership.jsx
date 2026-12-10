import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { IconCheck } from '../components/Icons'
import {
  FaUserPlus, FaUnlockKeyhole, FaMapLocationDot, FaHeartCircleCheck,
  FaStar, FaEarthAmericas, FaCalendarDays, FaTicket, FaHeart, FaCircleCheck, FaLock,
} from 'react-icons/fa6'
import { MEMBERSHIP_IMAGE } from '../data/images'
import { useAuth } from '../lib/store'
import { useSeo } from '../lib/seo'

const STEPS = [
  { icon: FaUserPlus, title: 'Create your free account', text: 'Name, email and password. No card needed for this step.', meta: 'Under 1 minute' },
  { icon: FaUnlockKeyhole, title: 'Unlock full access', text: '$19.99 a year through Authorize.net’s secure checkout. Cancel anytime.', meta: 'Secure checkout' },
  { icon: FaMapLocationDot, title: 'Explore your city', text: 'Every event by date and category, in any city we cover, starting right away.', meta: 'Instant access' },
  { icon: FaHeartCircleCheck, title: 'Pick your favourites', text: 'Choose about three categories and see those events highlighted first.', meta: 'Change anytime' },
]

const FEATURES = [
  { icon: FaStar, label: 'Weekly featured events (5 per city)', text: 'Picked by our team, refreshed every week.', free: true },
  { icon: FaEarthAmericas, label: 'Every event in every city', text: 'Full lists for 450+ cities, not just five.', free: false },
  { icon: FaCalendarDays, label: 'Date calendar and category filters', text: 'Find something for tonight or next weekend.', free: false },
  { icon: FaTicket, label: 'Full event details, tickets and links', text: 'Times, venues, tickets, videos and sponsors.', free: false },
  { icon: FaHeart, label: 'Favourite categories highlighted', text: 'Your picks first, in every city.', free: false },
]

const FAQ = [
  ['What do I see without a membership?', 'Five featured events per city, picked by our team and refreshed every week. Members see the full list.'],
  ['How much is it?', '$19.99 per year. That’s less than a movie ticket for a full year of events in every city we cover.'],
  ['Can I cancel?', 'Yes, anytime from your account. You keep access until the end of the year you paid for.'],
  ['Which cities are covered?', 'Live events in 450+ cities across all 50 states and Washington, DC, and we add more every week.'],
  ['I organize events. Do I need to pay?', 'No. Adding events is always free. Create a free organizer account and submit your event.'],
]

export default function Membership() {
  const { user, update } = useAuth()
  const navigate = useNavigate()
  const [paying, setPaying] = useState(false)

  useSeo({
    title: 'Membership – every event in every city for $19.99/year',
    description: 'Membership gives you the full list of events in every city we cover, with date and category filters. $19.99 a year, cancel anytime.',
    path: '/membership',
  })

  // DEMO: stands in for the Authorize.net pay link the client will supply.
  const pay = () => {
    setPaying(true)
    setTimeout(() => {
      update({ member: true, memberSince: new Date().toISOString() })
      navigate('/account?welcome=1')
    }, 900)
  }

  return (
    <>
      <PageHero eyebrow="Membership" title="Stop missing what&rsquo;s happening in your city" image={MEMBERSHIP_IMAGE}>
        <p className="hero-sub">Full access to every event in every city we cover. $19.99 a year, cancel anytime.</p>
      </PageHero>

      {/* What members get: premium comparison table (concept 2 of "Free vs member + price") */}
      <section className="section section-soft join-anchor" id="join">
        <div className="container">
          <div className="section-head center-head">
            <span className="eyebrow">What members get</span>
            <h2>Free visitors see five events. Members see them all.</h2>
          </div>
          <div className="p2">
            <div className="p2-row p2-headrow">
              <div />
              <div className="p2-col"><strong>Free</strong><span>$0</span></div>
              <div className="p2-col p2-hi p2-hi-top">
                <span className="p2-tag">Recommended</span>
                <strong>Member</strong>
                <span>$19.99/yr</span>
              </div>
            </div>
            {FEATURES.map((f) => (
              <div key={f.label} className="p2-row">
                <div className="p2-feat"><f.icon /><div><strong>{f.label}</strong><small>{f.text}</small></div></div>
                <div className="p2-col">{f.free ? <FaCircleCheck className="p-yes" /> : <FaLock className="p-no" />}</div>
                <div className="p2-col p2-hi"><FaCircleCheck className="p-yes" /></div>
              </div>
            ))}
            <div className="p2-row p2-footrow">
              <div className="p2-note">Renews yearly. Cancel anytime.<br />Secure payment by Authorize.net.</div>
              <div className="p2-col"><Link to="/states" className="text-link">Browse free</Link></div>
              <div className="p2-col p2-hi p2-hi-bottom">
                {user?.member ? (
                  <>
                    <span className="status-ok small"><IconCheck width={16} height={16} /> You&rsquo;re a member</span>
                    <Link to="/account" className="btn btn-dark btn-block btn-sm">My account</Link>
                  </>
                ) : user ? (
                  <button className="btn btn-primary btn-block" onClick={pay} disabled={paying}>
                    {paying ? 'Opening checkout…' : 'Unlock access'}
                  </button>
                ) : (
                  <Link to="/signup?next=membership" className="btn btn-primary btn-block">Sign up</Link>
                )}
              </div>
            </div>
          </div>
          {!user && <p className="small center p-login">Already a member? <Link to="/login">Log in</Link></p>}
        </div>
      </section>

      {/* How it works: curved-path timeline (concept 1 of "How it works") */}
      <section className="section dotted-bg">
        <div className="container">
          <div className="section-head center-head">
            <span className="eyebrow">How it works</span>
            <h2>Four steps to your next plan</h2>
          </div>
          <ol className="t1">
            <svg className="t1-path" viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="t1g-live" x1="0" x2="1">
                  <stop offset="0" stopColor="#d81b1a" />
                  <stop offset="1" stopColor="#141414" />
                </linearGradient>
              </defs>
              <path d="M60 60 C 200 60 220 180 375 180 S 540 60 625 60 S 800 180 940 180" fill="none" stroke="url(#t1g-live)" strokeWidth="3" strokeDasharray="10 10" />
            </svg>
            {STEPS.map((s, i) => (
              <li key={s.title} className={`t1-step ${i % 2 ? 'low' : ''}`}>
                <div className="t1-node" aria-hidden="true"><s.icon /><span>{String(i + 1).padStart(2, '0')}</span></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="tl-meta">{s.meta}</span>
              </li>
            ))}
          </ol>
          <div className="center tl-cta">
            <Link to={user ? '/membership#join' : '/signup?next=membership'} className="btn btn-primary btn-lg">
              {user?.member ? 'Explore events' : 'Start with step 1'}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="section-head center-head">
            <span className="eyebrow">Questions</span>
            <h2>Good to know</h2>
          </div>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
