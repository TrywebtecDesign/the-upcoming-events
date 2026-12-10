import { useState } from 'react'
import { Link } from 'react-router-dom'
import { px, IMG } from '../data/images'
import { IconMail, IconSearch, IconUser, IconPlus, IconTicket, IconArrow } from '../components/Icons'

const FAQ = [
  { group: 'members', q: 'What do I see without a membership?', a: 'Five featured events per city, picked by our team and refreshed every week. Members see the full list.' },
  { group: 'billing', q: 'How much is it?', a: '$19.99 per year. That’s less than a movie ticket for a full year of events in every city we cover.' },
  { group: 'billing', q: 'Can I cancel?', a: 'Yes, anytime from your account. You keep access until the end of the year you paid for.' },
  { group: 'members', q: 'Which cities are covered?', a: 'Live events in 450+ cities across all 50 states and Washington, DC, and we add more every week.' },
  { group: 'members', q: 'Can I choose which events I see first?', a: 'Yes. Pick about three favourite categories in your account and matching events are highlighted in every city.' },
  { group: 'organizers', q: 'I organize events. Do I need to pay?', a: 'No. Adding events is always free. Create a free organizer account and submit your event.' },
  { group: 'organizers', q: 'How long until my event is published?', a: 'Our team reviews every event, usually within one business day, and emails you when it’s live.' },
]

const Contact = ({ light = false }) => (
  <Link to="/contact-us" className={`btn ${light ? 'btn-light' : 'btn-primary'}`}>Contact us <IconArrow width={16} height={16} /></Link>
)

function Accordion({ items = FAQ, numbered = false, variant = '' }) {
  const [open, setOpen] = useState(0)
  return (
    <div className={`f-acc ${variant}`}>
      {items.map((f, i) => (
        <div key={f.q} className={`f-item ${open === i ? 'open' : ''}`}>
          <button className="f-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {numbered && <span className="f-n">{String(i + 1).padStart(2, '0')}</span>}
            <span className="f-qt">{f.q}</span>
            <span className="f-pm" aria-hidden="true" />
          </button>
          <div className="f-a"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  )
}

// 1 — Photo + floating help card, accordion beside
function F1() {
  return (
    <section className="cv-section">
      <div className="container f1">
        <div className="f1-media">
          <img src={px(IMG.friendsMap, 900)} alt="" />
          <div className="f1-help">
            <IconMail />
            <div><strong>Still have questions?</strong><span>We reply within one business day.</span></div>
            <Contact />
          </div>
        </div>
        <div>
          <span className="eyebrow">Questions</span>
          <h2>Good to know</h2>
          <Accordion />
        </div>
      </div>
    </section>
  )
}

// 2 — Full background photo + frosted accordion
function F2() {
  return (
    <section className="f2" style={{ backgroundImage: `url(${px(IMG.crowdDay, 1920)})` }}>
      <div className="f2-overlay" />
      <div className="container f2-inner">
        <div className="section-head center-head">
          <span className="eyebrow eyebrow-light">Questions</span>
          <h2 className="cv-white">Everything you need to know</h2>
        </div>
        <Accordion variant="f-glass" />
        <p className="f2-foot">Can&rsquo;t find your answer? <Link to="/contact-us">Contact us</Link></p>
      </div>
    </section>
  )
}

// 3 — Photo band header + open answer cards
function F3() {
  return (
    <section className="f3">
      <div className="f3-band" style={{ backgroundImage: `url(${px(IMG.couple, 1920)})` }}>
        <div className="f3-shade" />
        <div className="container f3-head">
          <span className="eyebrow eyebrow-light">Questions</span>
          <h2 className="cv-white">Good to know before you join</h2>
        </div>
      </div>
      <div className="container">
        <div className="f3-grid">
          {FAQ.slice(0, 6).map((f) => (
            <div key={f.q} className="f3-card">
              <span className="f3-q">Q</span>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 4 — Sticky photo panel + numbered accordion
function F4() {
  return (
    <section className="cv-section section-soft">
      <div className="container f4">
        <div className="f4-side" style={{ backgroundImage: `url(${px(IMG.phone, 900)})` }}>
          <div className="f4-shade" />
          <div className="f4-text">
            <span className="eyebrow eyebrow-light">Questions</span>
            <h2 className="cv-white">Answers, before you ask</h2>
            <p>Membership, billing and listing your own events.</p>
            <Contact light />
          </div>
        </div>
        <Accordion numbered variant="f-lined" />
      </div>
    </section>
  )
}

// 5 — Conversation bubbles over a blurred photo
function F5() {
  return (
    <section className="f5" style={{ backgroundImage: `url(${px(IMG.market, 1920)})` }}>
      <div className="f5-overlay" />
      <div className="container f5-inner">
        <div className="section-head center-head">
          <span className="eyebrow eyebrow-light">Questions</span>
          <h2 className="cv-white">You asked, we answered</h2>
        </div>
        <div className="f5-chat">
          {FAQ.slice(0, 4).map((f) => (
            <div key={f.q} className="f5-pair">
              <div className="f5-bubble f5-you">{f.q}</div>
              <div className="f5-them">
                <span className="f5-avatar">TUE</span>
                <div className="f5-bubble f5-us">{f.a}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="center"><Contact light /></div>
      </div>
    </section>
  )
}

// 6 — Tabs by topic, photo changes with the tab
function F6() {
  const tabs = [
    { key: 'members', label: 'Members', icon: IconUser, img: IMG.couple },
    { key: 'billing', label: 'Billing', icon: IconTicket, img: IMG.phone },
    { key: 'organizers', label: 'Organizers', icon: IconPlus, img: IMG.teamTalk },
  ]
  const [t, setT] = useState(0)
  const tab = tabs[t]
  return (
    <section className="cv-section">
      <div className="container">
        <div className="section-head center-head">
          <span className="eyebrow">Questions</span>
          <h2>Good to know</h2>
        </div>
        <div className="f6-tabs" role="tablist">
          {tabs.map((x, i) => (
            <button key={x.key} role="tab" aria-selected={i === t} className={i === t ? 'on' : ''} onClick={() => setT(i)}>
              <x.icon width={18} height={18} /> {x.label}
            </button>
          ))}
        </div>
        <div className="f6">
          <Accordion key={tab.key} items={FAQ.filter((f) => f.group === tab.key)} />
          <div className="f6-img">
            <img key={tab.img} src={px(tab.img, 900)} alt="" />
            <div className="f6-badge"><strong>{FAQ.filter((f) => f.group === tab.key).length}</strong> answers about {tab.label.toLowerCase()}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

// 7 — Help-centre search over a photo
function F7() {
  const [q, setQ] = useState('')
  const items = FAQ.filter((f) => (f.q + f.a).toLowerCase().includes(q.toLowerCase()))
  return (
    <section className="f7">
      <div className="f7-hero" style={{ backgroundImage: `url(${px(IMG.crowdNight, 1920)})` }}>
        <div className="f7-shade" />
        <div className="container f7-head">
          <span className="eyebrow eyebrow-light">Help centre</span>
          <h2 className="cv-white">How can we help?</h2>
          <label className="f7-search">
            <IconSearch />
            <span className="sr-only">Search questions</span>
            <input placeholder="Search: price, cancel, cities, organizers…" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
        </div>
      </div>
      <div className="container f7-body">
        {items.length ? <Accordion key={q} items={items} /> : <p className="empty">No answers match &ldquo;{q}&rdquo;. Try another word or contact us.</p>}
        <aside className="f7-contact">
          <img src={px(IMG.smiling, 600)} alt="" />
          <div>
            <strong>Talk to a real person</strong>
            <p>Our team answers every message within one business day.</p>
            <Contact />
          </div>
        </aside>
      </div>
    </section>
  )
}

export const FAQ_CONCEPTS = [
  { name: 'Photo + help card', desc: 'Large photo with a floating "Still have questions?" card, accordion beside it.', Component: F1 },
  { name: 'Full photo + frosted accordion', desc: 'Crowd photo behind a centred, frosted-glass accordion.', Component: F2 },
  { name: 'Photo band + answer cards', desc: 'Photo header band, then all answers visible as cards.', Component: F3 },
  { name: 'Photo panel + numbered list', desc: 'Tall photo panel with heading and contact button; numbered accordion.', Component: F4 },
  { name: 'Chat conversation', desc: 'Questions and answers as chat bubbles over a dimmed photo.', Component: F5 },
  { name: 'Topic tabs + changing photo', desc: 'Members / Billing / Organizers tabs; the photo changes with the tab.', Component: F6 },
  { name: 'Help centre search', desc: 'Photo header with a live search box that filters the questions.', Component: F7 },
]
