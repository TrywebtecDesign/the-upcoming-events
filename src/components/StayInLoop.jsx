import { useState } from 'react'
import { FaEnvelope, FaCheck } from 'react-icons/fa6'
import { saveLead } from '../lib/store'
import { px, LOOP_CTA_IMAGE } from '../data/images'

// "Stay in the loop" capture as a boxed call-to-action with a photo background.
// Saved to the site database (demo: localStorage) for the client's future email campaign.
export default function StayInLoop({ source = 'stay-in-loop' }) {
  const [form, setForm] = useState({ name: '', email: '' })
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    saveLead({ ...form, source })
    setDone(true)
  }

  return (
    <section className="section loop-section">
      <div className="container">
        <div className="loop-box" style={{ backgroundImage: `url(${px(LOOP_CTA_IMAGE, 1600)})` }}>
          <div className="loop-box-copy">
            <span className="lo-eyebrow loop-chip"><FaEnvelope /> Stay in the loop</span>
            <h2>Not ready to join? Get the best events in your inbox.</h2>
            <p>One short email with what&rsquo;s coming up near you. No spam, unsubscribe anytime.</p>
          </div>
          <div className="loop-box-form">
            {done ? (
              <p className="lo-done" role="status"><FaCheck /> Thanks {form.name}, you&rsquo;re on the list.</p>
            ) : (
              <form className="lo-form" onSubmit={submit}>
                <label className="sr-only" htmlFor={`${source}-name`}>First name</label>
                <input id={`${source}-name`} placeholder="First name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <span className="lo-sep" aria-hidden="true" />
                <label className="sr-only" htmlFor={`${source}-email`}>Email</label>
                <input id={`${source}-email`} type="email" placeholder="Email address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <button className="btn btn-primary">Keep me posted</button>
              </form>
            )}
            <ul className="lo-trust">
              <li><FaCheck /> Weekly picks</li>
              <li><FaCheck /> Your city only</li>
              <li><FaCheck /> Free</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
