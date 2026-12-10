import { useState } from 'react'
import { Link } from 'react-router-dom'
import { saveLead } from '../lib/store'
import { px, rbg, LOOP_IMAGE, ORGANIZER_IMAGE } from '../data/images'
import { IconArrow, IconCheck, IconMail } from './Icons'

// Homepage: "Stay in the loop" capture and the organizer call-out in one section.
export default function LoopAndOrganizers() {
  const [form, setForm] = useState({ name: '', email: '' })
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    saveLead({ ...form, source: 'home' })
    setDone(true)
  }

  return (
    <section className="lo rbg" style={rbg(LOOP_IMAGE)}>
      <div className="lo-overlay" />
      <div className="container lo-grid">
        <div className="lo-loop">
          <span className="lo-eyebrow"><IconMail width={16} height={16} /> Stay in the loop</span>
          <h2>Not ready to join? Get the best events in your inbox.</h2>
          <p>One short email with what&rsquo;s coming up near you. No spam, unsubscribe anytime.</p>
          {done ? (
            <p className="lo-done" role="status"><IconCheck /> Thanks {form.name}, you&rsquo;re on the list.</p>
          ) : (
            <form className="lo-form" onSubmit={submit}>
              <label className="sr-only" htmlFor="lo-name">First name</label>
              <input id="lo-name" placeholder="First name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <span className="lo-sep" aria-hidden="true" />
              <label className="sr-only" htmlFor="lo-email">Email</label>
              <input id="lo-email" type="email" placeholder="Email address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <button className="btn btn-primary">Keep me posted</button>
            </form>
          )}
          <ul className="lo-trust">
            <li><IconCheck width={16} height={16} /> Weekly picks</li>
            <li><IconCheck width={16} height={16} /> Your city only</li>
            <li><IconCheck width={16} height={16} /> Free</li>
          </ul>
        </div>

        <div className="lo-org">
          <img src={px(ORGANIZER_IMAGE, 700)} alt="Event organizers preparing a venue for a local event" loading="lazy" decoding="async" width="700" height="467" />
          <div className="lo-org-body">
            <span className="lo-eyebrow">For organizers, venues &amp; planners</span>
            <h3>Hosting something? List it for free.</h3>
            <p>Create a free organizer account once and your details are saved for every event you add.</p>
            <Link to="/event-submission" className="btn btn-light btn-block">Add your event <IconArrow width={18} height={18} /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
