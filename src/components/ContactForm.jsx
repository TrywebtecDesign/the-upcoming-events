import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaUser, FaPlus, FaEnvelope, FaPaperPlane, FaCheck } from 'react-icons/fa6'
import Dropdown from './Dropdown'
import { saveLead } from '../lib/store'

export const TOPICS = ['Event-goer question', 'Membership or billing', 'Organizer question', 'Partnerships and advertising', 'Something else']

export const INFO = [
  { icon: FaUser, title: 'Members', text: <>Manage your membership and favourite categories in <Link to="/account">your account</Link>.</> },
  { icon: FaPlus, title: 'Organizers', text: <>Listing is free. <Link to="/event-submission">Add your event</Link> and we review it within a business day.</> },
  { icon: FaEnvelope, title: 'Not ready to join?', text: <>Tick &ldquo;keep me in the loop&rdquo; and we&rsquo;ll send the best events your way.</> },
]

// Contact form (submissions stored in the demo database). `dark` styles it for photo/dark backgrounds;
// passing `topic` fixes the topic and hides the topic field.
export function ContactForm({ dark = false, topic, title = 'Send us a message', compact = false }) {
  const [form, setForm] = useState({ name: '', email: '', topic: topic || TOPICS[0], message: '', loop: true })
  const [done, setDone] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const value = topic ?? form.topic

  if (done) {
    return (
      <div className={`c-form ${dark ? 'c-dark' : ''} c-done`} role="status">
        <span className="c-done-icon"><FaCheck /></span>
        <h3>Thanks, {form.name}!</h3>
        <p>We&rsquo;ll reply to {form.email} within one business day.</p>
      </div>
    )
  }
  return (
    <form
      className={`c-form ${dark ? 'c-dark' : ''} ${compact ? 'c-compact' : ''}`}
      onSubmit={(e) => { e.preventDefault(); saveLead({ ...form, topic: value, source: 'contact' }); setDone(true) }}
    >
      {title && <h3>{title}</h3>}
      <div className="c-row">
        <label className="c-field"><span>Name</span><input required autoComplete="name" value={form.name} onChange={set('name')} /></label>
        <label className="c-field"><span>Email</span><input type="email" required autoComplete="email" value={form.email} onChange={set('email')} /></label>
      </div>
      {topic === undefined && (
        <div className="c-field">
          <span>I&rsquo;m writing about</span>
          <Dropdown value={form.topic} onChange={(v) => setForm({ ...form, topic: v })} options={TOPICS.map((t) => ({ value: t, label: t }))} />
        </div>
      )}
      <label className="c-field"><span>Message</span><textarea rows={compact ? 4 : 5} required value={form.message} onChange={set('message')} /></label>
      <label className="c-check"><input type="checkbox" checked={form.loop} onChange={set('loop')} /> Keep me in the loop about upcoming events</label>
      <button className="btn btn-primary btn-lg btn-block"><FaPaperPlane /> Send message</button>
    </form>
  )
}

export function InfoList({ light = false }) {
  return (
    <div className={`c-info ${light ? 'c-info-light' : ''}`}>
      {INFO.map((x) => (
        <div key={x.title} className="c-info-item">
          <span className="c-info-icon"><x.icon /></span>
          <div><strong>{x.title}</strong><p>{x.text}</p></div>
        </div>
      ))}
    </div>
  )
}
