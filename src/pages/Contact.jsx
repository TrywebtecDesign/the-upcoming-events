import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { saveLead } from '../lib/store'
import { useSeo } from '../lib/seo'
import { CONTACT_IMAGE } from '../data/images'
import { IconCheck, IconMail, IconPlus, IconUser } from '../components/Icons'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Event-goer question', message: '', loop: true })
  const [done, setDone] = useState(false)
  useSeo({
    title: 'Contact us',
    description: 'Questions about membership or listing an event? Send us a message and we’ll get back to you.',
    path: '/contact-us',
  })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = (e) => {
    e.preventDefault()
    saveLead({ ...form, source: 'contact' })
    setDone(true)
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="We&rsquo;d love to hear from you" image={CONTACT_IMAGE} small>
        <p className="hero-sub">Questions about membership, an event you listed, or a city you want us to cover.</p>
      </PageHero>
      <section className="section">
        <div className="container contact-layout">
          <div className="aside-card">
            {done ? (
              <div className="stack" role="status">
                <span className="status-ok"><IconCheck /> Message sent</span>
                <h2 className="h3">Thanks, {form.name}!</h2>
                <p>We&rsquo;ll reply to {form.email} within one business day.</p>
              </div>
            ) : (
              <form className="stack" onSubmit={submit}>
                <h2 className="h3">Send us a message</h2>
                <div className="field-pair">
                  <label className="field"><span>Name</span><input required autoComplete="name" value={form.name} onChange={set('name')} /></label>
                  <label className="field"><span>Email</span><input type="email" required autoComplete="email" value={form.email} onChange={set('email')} /></label>
                </div>
                <label className="field"><span>I&rsquo;m writing about</span>
                  <select value={form.topic} onChange={set('topic')}>
                    <option>Event-goer question</option>
                    <option>Membership or billing</option>
                    <option>Organizer question</option>
                    <option>Partnerships and advertising</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label className="field"><span>Message</span><textarea rows="6" required value={form.message} onChange={set('message')} /></label>
                <label className="toggle">
                  <input type="checkbox" checked={form.loop} onChange={set('loop')} />
                  <span>Keep me in the loop about upcoming events</span>
                </label>
                <button className="btn btn-primary btn-lg">Send message</button>
              </form>
            )}
          </div>
          <div className="contact-side">
            <div className="contact-item">
              <IconUser />
              <div>
                <h3>Members</h3>
                <p>Manage your membership and favourite categories in <Link to="/account">your account</Link>.</p>
              </div>
            </div>
            <div className="contact-item">
              <IconPlus />
              <div>
                <h3>Organizers</h3>
                <p>Listing is free. <Link to="/event-submission">Add your event</Link> and our team reviews it within a business day.</p>
              </div>
            </div>
            <div className="contact-item">
              <IconMail />
              <div>
                <h3>Not ready to join?</h3>
                <p>Tick &ldquo;keep me in the loop&rdquo; and we&rsquo;ll send the best events your way.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
