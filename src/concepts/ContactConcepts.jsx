import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaUser, FaPlus, FaEnvelope, FaClock, FaPaperPlane, FaTicket, FaCircleQuestion, FaCheck } from 'react-icons/fa6'
import { px, IMG } from '../data/images'
import { saveLead } from '../lib/store'

const TOPICS = ['Event-goer question', 'Membership or billing', 'Organizer question', 'Partnerships and advertising', 'Something else']

const INFO = [
  { icon: FaUser, title: 'Members', text: <>Manage your membership and favourite categories in <Link to="/account">your account</Link>.</> },
  { icon: FaPlus, title: 'Organizers', text: <>Listing is free. <Link to="/event-submission">Add your event</Link> and we review it within a business day.</> },
  { icon: FaEnvelope, title: 'Not ready to join?', text: <>Tick &ldquo;keep me in the loop&rdquo; and we&rsquo;ll send the best events your way.</> },
]

// Shared, working form for every concept. `dark` styles it for photo/dark backgrounds.
function ContactForm({ dark = false, topic, title = 'Send us a message', compact = false }) {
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
        <label className="c-field"><span>I&rsquo;m writing about</span>
          <select value={form.topic} onChange={set('topic')}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
      )}
      <label className="c-field"><span>Message</span><textarea rows={compact ? 4 : 5} required value={form.message} onChange={set('message')} /></label>
      <label className="c-check"><input type="checkbox" checked={form.loop} onChange={set('loop')} /> Keep me in the loop about upcoming events</label>
      <button className="btn btn-primary btn-lg btn-block"><FaPaperPlane /> Send message</button>
    </form>
  )
}

const InfoList = ({ light = false }) => (
  <div className={`c-info ${light ? 'c-info-light' : ''}`}>
    {INFO.map((x) => (
      <div key={x.title} className="c-info-item">
        <span className="c-info-icon"><x.icon /></span>
        <div><strong>{x.title}</strong><p>{x.text}</p></div>
      </div>
    ))}
  </div>
)

/* 1 — One card: photo panel with info, form beside */
function C1() {
  return (
    <section className="cv-section section-soft">
      <div className="container">
        <div className="c1">
          <div className="c1-photo" style={{ backgroundImage: `url(${px(IMG.friendsMap, 1000)})` }}>
            <div className="c1-shade" />
            <div className="c1-inner">
              <span className="eyebrow eyebrow-light">Contact</span>
              <h2>We&rsquo;d love to hear from you</h2>
              <InfoList light />
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

/* 2 — Full background photo, floating white form */
function C2() {
  return (
    <section className="c2" style={{ backgroundImage: `url(${px(IMG.crowdDay, 1920)})` }}>
      <div className="c2-shade" />
      <div className="container c2-grid">
        <div className="c2-copy">
          <span className="eyebrow eyebrow-light">Get in touch</span>
          <h2>Questions? We reply within one business day.</h2>
          <InfoList light />
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

/* 3 — Photo band header, form card pulled up, info cards beneath */
function C3() {
  return (
    <section className="c3">
      <div className="c3-band" style={{ backgroundImage: `url(${px(IMG.couple, 1920)})` }}>
        <div className="c3-shade" />
        <div className="container c3-head">
          <span className="eyebrow eyebrow-light">Contact</span>
          <h2>Talk to the team behind your city&rsquo;s events</h2>
        </div>
      </div>
      <div className="container c3-body">
        <ContactForm />
        <div className="c3-cards">
          {INFO.map((x) => (
            <div key={x.title} className="c3-card"><x.icon /><strong>{x.title}</strong><p>{x.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 4 — Dark glass form centred over a photo */
function C4() {
  return (
    <section className="c4" style={{ backgroundImage: `url(${px(IMG.crowdNight, 1920)})` }}>
      <div className="c4-shade" />
      <div className="container c4-inner">
        <div className="section-head center-head">
          <span className="eyebrow eyebrow-light">Contact</span>
          <h2 className="cv-white">Send us a message</h2>
        </div>
        <ContactForm dark title="" />
        <div className="c4-pills">
          <span><FaClock /> Reply within 1 business day</span>
          <span><FaPlus /> Listing events is free</span>
          <span><FaEnvelope /> No spam, ever</span>
        </div>
      </div>
    </section>
  )
}

/* 5 — Choose a topic with photo cards, then the form */
function C5() {
  const topics = [
    { t: 'Event-goer question', label: 'Finding events', icon: FaCircleQuestion, img: IMG.market },
    { t: 'Membership or billing', label: 'Membership & billing', icon: FaTicket, img: IMG.phone },
    { t: 'Organizer question', label: 'Listing an event', icon: FaPlus, img: IMG.teamTalk },
    { t: 'Something else', label: 'Something else', icon: FaEnvelope, img: IMG.smiling },
  ]
  const [pick, setPick] = useState(0)
  return (
    <section className="cv-section">
      <div className="container">
        <div className="section-head center-head">
          <span className="eyebrow">Contact</span>
          <h2>What can we help with?</h2>
        </div>
        <div className="c5-topics" role="radiogroup">
          {topics.map((x, i) => (
            <button key={x.t} role="radio" aria-checked={pick === i} className={`c5-topic ${pick === i ? 'on' : ''}`} onClick={() => setPick(i)} style={{ backgroundImage: `url(${px(x.img, 500)})` }}>
              <span className="c5-ico"><x.icon /></span>
              <strong>{x.label}</strong>
              {pick === i && <span className="c5-tick"><FaCheck /></span>}
            </button>
          ))}
        </div>
        <div className="c5-form"><ContactForm key={pick} topic={topics[pick].t} title={`Message about: ${topics[pick].label}`} /></div>
      </div>
    </section>
  )
}

/* 6 — Photo collage + reply badge, form beside */
function C6() {
  return (
    <section className="cv-section section-soft">
      <div className="container c6">
        <div className="c6-collage">
          <img className="c6-a" src={px(IMG.smiling, 700)} alt="" />
          <img className="c6-b" src={px(IMG.teamTalk, 500)} alt="" />
          <img className="c6-c" src={px(IMG.volunteer, 500)} alt="" />
          <div className="c6-badge"><FaClock /><div><strong>Within 1 business day</strong><span>Average reply time</span></div></div>
        </div>
        <div>
          <span className="eyebrow">Contact</span>
          <h2>Real people, quick answers</h2>
          <p className="muted">Members, organizers or just curious: tell us what you need.</p>
          <ContactForm title="" />
        </div>
      </div>
    </section>
  )
}

/* 7 — Red info panel with photo, white form */
function C7() {
  return (
    <section className="cv-section">
      <div className="container">
        <div className="c7">
          <div className="c7-panel">
            <span className="b-chip">Contact</span>
            <h2>We&rsquo;d love to hear from you</h2>
            <InfoList light />
            <div className="c7-photo"><img src={px(IMG.volunteer, 700)} alt="" /></div>
          </div>
          <div className="c7-form"><ContactForm /></div>
        </div>
      </div>
    </section>
  )
}

export const CONTACT_CONCEPTS = [
  { name: 'Photo panel + form card', desc: 'One rounded card: photo panel with the help topics, form on the right.', Component: C1 },
  { name: 'Full photo + floating form', desc: 'Crowd photo across the section; white form floats over it on the right.', Component: C2 },
  { name: 'Photo header + overlapping form', desc: 'Photo band with heading; the form card overlaps it, help cards beside.', Component: C3 },
  { name: 'Dark glass form', desc: 'Centred frosted form over a night photo, with three reassurance pills.', Component: C4 },
  { name: 'Topic photo cards', desc: 'Pick a topic from four photo cards; the form adapts to that topic.', Component: C5 },
  { name: 'Photo collage + reply badge', desc: 'Three-photo collage with a "reply within 1 business day" badge.', Component: C6 },
  { name: 'Red panel + photo', desc: 'Brand-red panel with help topics and a photo, white form beside.', Component: C7 },
]
