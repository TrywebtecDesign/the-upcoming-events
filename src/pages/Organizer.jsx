import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useAuth } from '../lib/store'
import { useSeo, webPage, breadcrumbs } from '../lib/seo'
import { CATEGORIES } from '../data/categories'
import { STATES } from '../data/places'
import { ORGANIZER_HERO_IMAGE } from '../data/images'
import { IconCheck, IconPlus, IconUser } from '../components/Icons'

const EMPTY = {
  title: '', category: '', date: '', start: '', end: '', venue: '', address: '', city: '', state: '',
  description: '', price: '', tickets: '', website: '', social: '', video: '', sponsors: '',
}

export function AddEvent() {
  const { user, update } = useAuth()
  const [form, setForm] = useState(EMPTY)
  const [done, setDone] = useState(null)
  const [profile, setProfile] = useState({ org: '', phone: '' })

  const desc = 'Submit your event for free and reach people looking for things to do nearby. Concerts, pop-ups, open houses, markets and family events anywhere in the U.S.'
  useSeo({
    title: 'Submit an Event for Free',
    description: desc,
    keywords: 'submit an event for free, list your event, promote local events',
    path: '/event-submission',
    image: ORGANIZER_HERO_IMAGE,
    jsonLd: [webPage('WebPage', { name: 'Submit an event for free', path: '/event-submission', description: desc }), breadcrumbs([['Submit an event', '/event-submission']])],
  })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const entry = { ...form, id: Date.now(), status: 'In review', submittedAt: new Date().toISOString() }
    update({ submissions: [entry, ...(user.submissions || [])] })
    setDone(entry)
    setForm(EMPTY)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <PageHero eyebrow="For organizers" title="Add your event, free" image={ORGANIZER_HERO_IMAGE} small>
        <p className="hero-sub">Concerts, pop-ups, open houses, markets, workshops. If it has a location, date and time in the U.S., it belongs here.</p>
      </PageHero>
      <section className="section">
        <div className="container narrow">
          {!user ? (
            <div className="gate-card">
              <IconUser width={32} height={32} />
              <h2 className="h3">Create a free organizer account first</h2>
              <p>Your contact details are saved once, so every next event takes a couple of minutes. They are never shown publicly.</p>
              <div className="btn-pair center">
                <Link to="/signup?as=organizer" className="btn btn-primary">Create organizer account</Link>
                <Link to="/login?next=event-submission" className="btn btn-outline">Log in</Link>
              </div>
            </div>
          ) : !user.organizer ? (
            <form
              className="gate-card stack"
              onSubmit={(e) => {
                e.preventDefault()
                update({ organizer: { ...profile, name: user.name, email: user.email } })
              }}
            >
              <h2 className="h3">Set up your organizer profile</h2>
              <p>One-time step. We use these to contact you about your listings; they are never shown publicly.</p>
              <label className="field"><span>Organization or venue <em>(optional)</em></span><input value={profile.org} onChange={(e) => setProfile({ ...profile, org: e.target.value })} /></label>
              <label className="field"><span>Phone</span><input type="tel" required value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></label>
              <button className="btn btn-primary">Save and continue</button>
            </form>
          ) : (
            <>
              {done && (
                <div className="banner-ok" role="status">
                  <IconCheck /> Thanks! &ldquo;{done.title}&rdquo; was sent for review. We&rsquo;ll email you when it&rsquo;s published. <Link to="/organizer">See my events</Link>
                </div>
              )}
              <div className="saved-contact">
                <div>
                  <span className="eyebrow">Your saved contact details</span>
                  <p><strong>{user.organizer.org || user.name}</strong> · {user.email} {user.organizer.phone && `· ${user.organizer.phone}`}</p>
                  <p className="small muted">Used only by our team. Never shown on the site.</p>
                </div>
                <Link to="/organizer" className="text-link">My events</Link>
              </div>
              <form className="submit-form" onSubmit={submit}>
                <fieldset>
                  <legend>The event</legend>
                  <label className="field span-2"><span>Event name</span><input required value={form.title} onChange={set('title')} /></label>
                  <label className="field"><span>Category</span>
                    <select required value={form.category} onChange={set('category')}>
                      <option value="">Choose one</option>
                      {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </label>
                  <label className="field"><span>Price</span><input placeholder="Free, $10, $15–$40…" value={form.price} onChange={set('price')} /></label>
                  <label className="field span-2"><span>Description</span><textarea rows="5" required value={form.description} onChange={set('description')} /></label>
                  <label className="field span-2"><span>Event image</span><input type="file" accept="image/*" /></label>
                </fieldset>
                <fieldset>
                  <legend>When</legend>
                  <label className="field"><span>Date</span><input type="date" required value={form.date} onChange={set('date')} /></label>
                  <div className="field-pair">
                    <label className="field"><span>Starts</span><input type="time" required value={form.start} onChange={set('start')} /></label>
                    <label className="field"><span>Ends</span><input type="time" value={form.end} onChange={set('end')} /></label>
                  </div>
                </fieldset>
                <fieldset>
                  <legend>Where</legend>
                  <label className="field span-2"><span>Venue name</span><input required value={form.venue} onChange={set('venue')} /></label>
                  <label className="field span-2"><span>Street address</span><input required value={form.address} onChange={set('address')} /></label>
                  <label className="field"><span>City</span><input required value={form.city} onChange={set('city')} /></label>
                  <label className="field"><span>State</span>
                    <select required value={form.state} onChange={set('state')}>
                      <option value="">Choose a state</option>
                      {STATES.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
                    </select>
                  </label>
                  <p className="small muted span-2">We can only list events in the United States for now.</p>
                </fieldset>
                <fieldset>
                  <legend>Links <em>(optional)</em></legend>
                  <label className="field"><span>Tickets link</span><input type="url" placeholder="https://" value={form.tickets} onChange={set('tickets')} /></label>
                  <label className="field"><span>Website</span><input type="url" placeholder="https://" value={form.website} onChange={set('website')} /></label>
                  <label className="field"><span>Social media</span><input type="url" placeholder="https://instagram.com/…" value={form.social} onChange={set('social')} /></label>
                  <label className="field"><span>Video link</span><input type="url" placeholder="YouTube, TikTok…" value={form.video} onChange={set('video')} /></label>
                  <label className="field span-2"><span>Sponsors</span><input placeholder="Separate with commas" value={form.sponsors} onChange={set('sponsors')} /></label>
                </fieldset>
                <button className="btn btn-primary btn-lg"><IconPlus /> Submit event for review</button>
                <p className="small muted">Our team reviews every event before it goes live, usually within one business day.</p>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  )
}

export function MyEvents() {
  const { user } = useAuth()
  useSeo({ title: 'My events', noindex: true })
  if (!user) return <Navigate to="/login?next=organizer" replace />
  const subs = user.submissions || []

  return (
    <section className="section">
      <div className="container">
        <div className="account-head">
          <div>
            <span className="eyebrow">Organizer</span>
            <h1 className="h2">My events</h1>
          </div>
          <Link to="/event-submission" className="btn btn-primary"><IconPlus /> Add an event</Link>
        </div>
        {subs.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Event</th><th>Date</th><th>City</th><th>Status</th></tr>
              </thead>
              <tbody>
                {subs.map((s) => (
                  <tr key={s.id}>
                    <td><strong>{s.title}</strong><br /><span className="muted small">{s.category}</span></td>
                    <td>{s.date} {s.start}</td>
                    <td>{s.city}, {STATES.find((x) => x.slug === s.state)?.name}</td>
                    <td><span className={`status-pill ${s.status === 'Published' ? 'is-live' : ''}`}>{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="gate-card">
            <h2 className="h3">No events yet</h2>
            <p>Your submitted events and their status (in review, published) show up here.</p>
            <Link to="/event-submission" className="btn btn-primary">Add your first event</Link>
          </div>
        )}
      </div>
    </section>
  )
}
