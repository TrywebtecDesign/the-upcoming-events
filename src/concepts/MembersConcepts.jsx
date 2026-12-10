import { useState } from 'react'
import { Link } from 'react-router-dom'
import { px, IMG } from '../data/images'
import { IconGlobe, IconCalendar, IconHeart, IconLayers, IconCheck, IconLock, IconArrow } from '../components/Icons'

const BENEFITS = [
  { icon: IconGlobe, title: 'Every event, every city', text: 'Full lists for all the cities we cover, not just the weekly five.' },
  { icon: IconCalendar, title: 'Plan by date', text: 'A date calendar and filters to find something for tonight or next weekend.' },
  { icon: IconHeart, title: 'Your picks first', text: 'Choose your favourite categories and see those events highlighted.' },
  { icon: IconLayers, title: 'All the details', text: 'Times, venues, tickets, links and videos for every event.' },
]

const Price = ({ light = false }) => (
  <p className={`cv-price ${light ? 'is-light' : ''}`}>
    <sup>$</sup>19.99<span>/year</span>
  </p>
)

// 1 — Editorial split
function M1() {
  return (
    <section className="cv-section">
      <div className="container m1">
        <div className="m1-media">
          <img src={px(IMG.phone, 900)} alt="" />
          <div className="m1-pill"><strong>$19.99</strong> a year · cancel anytime</div>
        </div>
        <div>
          <span className="eyebrow">Membership</span>
          <h2>Everything that&rsquo;s on. All year.</h2>
          <ol className="m1-list">
            {BENEFITS.map((b, i) => (
              <li key={b.title}>
                <span className="m1-n">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{b.title}</h3><p>{b.text}</p></div>
              </li>
            ))}
          </ol>
          <div className="btn-pair">
            <Link to="/signup" className="btn btn-primary btn-lg">Become a member</Link>
            <Link to="/membership" className="btn btn-outline btn-lg">How it works</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// 2 — Dark bento grid
function M2() {
  return (
    <section className="cv-section cv-dark">
      <div className="container">
        <div className="m2">
          <div className="m2-hero" style={{ backgroundImage: `url(${px(IMG.crowdDay, 1000)})` }}>
            <div className="m2-hero-text">
              <span className="eyebrow eyebrow-light">Membership</span>
              <h2>Your city, fully unlocked.</h2>
            </div>
          </div>
          {BENEFITS.map((b) => (
            <div key={b.title} className="m2-tile">
              <b.icon />
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </div>
          ))}
          <div className="m2-price">
            <div>
              <span className="m2-small">Full access</span>
              <Price light />
              <span className="m2-small">Less than a movie ticket. Cancel anytime.</span>
            </div>
            <Link to="/signup" className="btn btn-dark btn-lg">Sign up <IconArrow width={18} height={18} /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// 3 — Phone showcase
function M3() {
  const rows = [
    ['Fri', '11', 'Hands-on Pottery Workshop', 'Workshop', true],
    ['Sat', '12', 'Saturday Farmers Market', 'Farmers Market', false],
    ['Sat', '12', 'Sunset Rooftop Concert', 'Concert', true],
    ['Sun', '13', 'Open House: Craftsman Bungalow', 'Open House', false],
  ]
  return (
    <section className="cv-section section-soft">
      <div className="container">
        <div className="center-head section-head">
          <span className="eyebrow">What members get</span>
          <h2>The whole city in your pocket</h2>
        </div>
        <div className="m3">
          <div className="m3-col">
            {BENEFITS.slice(0, 2).map((b) => (
              <div key={b.title} className="m3-benefit"><b.icon /><div><h3>{b.title}</h3><p>{b.text}</p></div></div>
            ))}
          </div>
          <div className="m3-phone" aria-hidden="true">
            <div className="m3-screen">
              <div className="m3-notch" />
              <div className="m3-app-head"><span>Reno</span><small>20 events</small></div>
              <div className="m3-dates">
                {['All', '11', '12', '13', '14'].map((d, i) => <span key={d} className={i === 0 ? 'on' : ''}>{d}</span>)}
              </div>
              {rows.map(([wd, d, t, c, fav]) => (
                <div key={t} className={`m3-row ${fav ? 'fav' : ''}`}>
                  <div className="m3-date"><small>{wd}</small><b>{d}</b></div>
                  <div><small>{c}</small><p>{t}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="m3-col">
            {BENEFITS.slice(2).map((b) => (
              <div key={b.title} className="m3-benefit"><b.icon /><div><h3>{b.title}</h3><p>{b.text}</p></div></div>
            ))}
          </div>
        </div>
        <div className="m3-foot">
          <Price />
          <span className="muted">Cancel anytime</span>
          <Link to="/signup" className="btn btn-primary btn-lg">Sign up</Link>
        </div>
      </div>
    </section>
  )
}

// 4 — Ticket
function M4() {
  return (
    <section className="cv-section cv-dark">
      <div className="container">
        <div className="center-head section-head">
          <span className="eyebrow">Membership</span>
          <h2 className="cv-white">Your all-access pass</h2>
        </div>
        <div className="m4-ticket">
          <div className="m4-stub" style={{ backgroundImage: `url(${px(IMG.crowdNight, 700)})` }}>
            <div className="m4-stub-text">
              <span>Admit one</span>
              <strong>All-Access</strong>
              <span>Every city · 12 months</span>
            </div>
          </div>
          <div className="m4-body">
            <ul className="m4-list">
              {BENEFITS.map((b) => (
                <li key={b.title}><IconCheck /><div><strong>{b.title}</strong><span>{b.text}</span></div></li>
              ))}
            </ul>
            <div className="m4-side">
              <Price />
              <p className="muted small">Renews yearly. Cancel anytime.</p>
              <Link to="/signup" className="btn btn-primary btn-block btn-lg">Get your pass</Link>
              <div className="m4-barcode" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// 5 — Free vs member switch (interactive)
function M5() {
  const [member, setMember] = useState(true)
  const events = ['Hands-on Pottery Workshop', 'Pet Adoption Pop-up', 'Holiday Lights Market', 'Guided Sunset Hike', 'Reno Night Market', 'Brewery Block Party', 'Stand-up Comedy Showcase', 'Open House: Craftsman Bungalow']
  return (
    <section className="cv-section">
      <div className="container m5">
        <div>
          <span className="eyebrow">What members get</span>
          <h2>See the difference for yourself</h2>
          <div className="m5-switch" role="radiogroup" aria-label="View as">
            <button role="radio" aria-checked={!member} className={!member ? 'on' : ''} onClick={() => setMember(false)}>Free visitor</button>
            <button role="radio" aria-checked={member} className={member ? 'on' : ''} onClick={() => setMember(true)}>Member</button>
          </div>
          <ul className="m5-points">
            {BENEFITS.map((b, i) => (
              <li key={b.title} className={member || i === 0 ? '' : 'off'}>
                {member || i === 0 ? <IconCheck /> : <IconLock />}
                <div><strong>{i === 0 && !member ? '5 featured events per city' : b.title}</strong><span>{i === 0 && !member ? 'Picked by our team, refreshed weekly.' : b.text}</span></div>
              </li>
            ))}
          </ul>
          <div className="btn-pair">
            <Link to="/signup" className="btn btn-primary btn-lg">Become a member, $19.99/yr</Link>
          </div>
        </div>
        <div className="m5-preview" style={{ backgroundImage: `url(${px(IMG.market, 900)})` }}>
          <div className="m5-card">
            <div className="m5-card-head"><strong>Reno this week</strong><span>{member ? '20 events' : '5 of 20'}</span></div>
            {events.map((e, i) => {
              const locked = !member && i >= 5
              return (
                <div key={e} className={`m5-row ${locked ? 'locked' : ''}`}>
                  <span className="m5-dot" />
                  <span>{locked ? 'Members-only event' : e}</span>
                  {locked && <IconLock width={14} height={14} />}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

// 6 — Immersive image + glass card
function M6() {
  return (
    <section className="m6" style={{ backgroundImage: `url(${px(IMG.crowdDay, 1920)})` }}>
      <div className="m6-overlay" />
      <div className="container m6-inner">
        <div className="m6-copy">
          <span className="eyebrow eyebrow-light">Membership</span>
          <h2>Never hear about it the day after.</h2>
          <p>Members see every event in every city we cover, sorted by date, with their favourite categories first.</p>
        </div>
        <div className="m6-card">
          <span className="price-label">Full access</span>
          <Price light />
          <ul>
            {BENEFITS.map((b) => <li key={b.title}><IconCheck width={18} height={18} /> {b.title}</li>)}
          </ul>
          <Link to="/signup" className="btn btn-primary btn-block btn-lg">Sign up</Link>
          <span className="m6-note">Cancel anytime</span>
        </div>
      </div>
    </section>
  )
}

// 7 — Numbers
function M7() {
  const stats = [
    ['450+', 'cities with live events'],
    ['42', 'event categories'],
    ['All', 'events, not just 5 a week'],
    ['$1.67', 'a month, billed yearly'],
  ]
  return (
    <section className="cv-section m7">
      <div className="container">
        <div className="m7-head">
          <div>
            <span className="eyebrow m7-eyebrow">What members get</span>
            <h2>Small price. Big calendar.</h2>
          </div>
          <Link to="/signup" className="btn btn-dark btn-lg">Sign up for $19.99/year</Link>
        </div>
        <div className="m7-stats">
          {stats.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}
        </div>
        <div className="m7-strip">
          {[IMG.couple, IMG.family, IMG.market, IMG.crowdNight].map((id) => <img key={id} src={px(id, 500)} alt="" />)}
        </div>
        <ul className="m7-benefits">
          {BENEFITS.map((b) => <li key={b.title}><b.icon /> {b.title}</li>)}
        </ul>
      </div>
    </section>
  )
}

export const MEMBERS_CONCEPTS = [
  { name: 'Editorial split', desc: 'Tall photo with price pill, numbered benefits list, two buttons.', Component: M1 },
  { name: 'Dark bento grid', desc: 'Dark section; photo tile, four benefit tiles and a red price tile.', Component: M2 },
  { name: 'Phone showcase', desc: 'A phone showing the member event list, benefits on both sides.', Component: M3 },
  { name: 'All-access ticket', desc: 'Membership presented as an event ticket with stub and barcode.', Component: M4 },
  { name: 'Free vs member switch', desc: 'Interactive toggle that locks and unlocks a sample event list.', Component: M5 },
  { name: 'Immersive photo + glass card', desc: 'Full-bleed crowd photo, frosted price card on the right.', Component: M6 },
  { name: 'Big numbers', desc: 'Red section with key figures, photo strip and benefit icons.', Component: M7 },
]
