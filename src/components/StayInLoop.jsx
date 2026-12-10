import { useState } from 'react'
import { saveLead } from '../lib/store'
import { IconMail } from './Icons'

// "Stay in the loop" capture. Saved to the site database (demo: localStorage)
// for the client's future email campaign.
export default function StayInLoop({ source = 'stay-in-loop', dark = false }) {
  const [form, setForm] = useState({ name: '', email: '' })
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    saveLead({ ...form, source })
    setDone(true)
  }

  return (
    <section className={`loop ${dark ? 'loop-dark' : ''}`}>
      <div className="container loop-inner">
        <div className="loop-copy">
          <span className="loop-icon"><IconMail /></span>
          <div>
            <h2>Not ready to join? Stay in the loop.</h2>
            <p>Get a short email with the best events coming up. No spam, unsubscribe anytime.</p>
          </div>
        </div>
        {done ? (
          <p className="loop-done" role="status">Thanks {form.name}, you&rsquo;re on the list.</p>
        ) : (
          <form className="loop-form" onSubmit={submit}>
            <label className="sr-only" htmlFor={`${source}-name`}>First name</label>
            <input id={`${source}-name`} placeholder="First name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <label className="sr-only" htmlFor={`${source}-email`}>Email</label>
            <input id={`${source}-email`} type="email" placeholder="Email address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <button className="btn btn-primary">Keep me posted</button>
          </form>
        )}
      </div>
    </section>
  )
}
