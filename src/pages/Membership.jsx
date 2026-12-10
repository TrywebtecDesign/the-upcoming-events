import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { IconCheck, IconUser, IconLock, IconCalendar, IconHeart } from '../components/Icons'
import { MEMBERSHIP_IMAGE } from '../data/images'
import { useAuth } from '../lib/store'
import { useSeo } from '../lib/seo'

const STEPS = [
  { icon: IconUser, title: 'Create your free account', text: 'Name, email and password. Takes under a minute.' },
  { icon: IconLock, title: 'Unlock full access', text: '$19.99 a year, paid securely through Authorize.net. Cancel anytime.' },
  { icon: IconCalendar, title: 'Explore your city', text: 'Every event by date and category, in any city we cover.' },
  { icon: IconHeart, title: 'Pick your favourites', text: 'Choose about three categories and see those events first.' },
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

      <section className="section">
        <div className="container members">
          <div className="members-copy">
            <span className="eyebrow">What members get</span>
            <h2>Free visitors see five events. Members see them all.</h2>
            <table className="compare-table">
              <thead>
                <tr><th></th><th>Free visitor</th><th>Member</th></tr>
              </thead>
              <tbody>
                <tr><td>Weekly featured events (5 per city)</td><td><IconCheck /></td><td><IconCheck /></td></tr>
                <tr><td>Every event in every city</td><td>&mdash;</td><td><IconCheck /></td></tr>
                <tr><td>Date calendar and category filters</td><td>&mdash;</td><td><IconCheck /></td></tr>
                <tr><td>Full event details, tickets and links</td><td>&mdash;</td><td><IconCheck /></td></tr>
                <tr><td>Favourite categories highlighted</td><td>&mdash;</td><td><IconCheck /></td></tr>
              </tbody>
            </table>
          </div>
          <div className="price-card" id="join">
            <span className="price-label">Full access</span>
            <p className="price-big"><sup>$</sup>19.99<span>/year</span></p>
            <p className="price-note">Renews yearly. Cancel anytime.</p>
            {user?.member ? (
              <>
                <p className="status-ok"><IconCheck /> You&rsquo;re a member</p>
                <Link to="/account" className="btn btn-dark btn-block">My account</Link>
              </>
            ) : user ? (
              <>
                <button className="btn btn-primary btn-block btn-lg" onClick={pay} disabled={paying}>
                  {paying ? 'Opening secure checkout…' : 'Unlock full access'}
                </button>
                <p className="small center muted">Secure payment by Authorize.net</p>
              </>
            ) : (
              <>
                <Link to="/signup?next=membership" className="btn btn-primary btn-block btn-lg">Sign up</Link>
                <p className="small center">Already a member? <Link to="/login">Log in</Link></p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head center-head">
            <span className="eyebrow">How it works</span>
            <h2>Four steps to your next plan</h2>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div key={s.title} className="step">
                <span className="step-num">{i + 1}</span>
                <s.icon />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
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
