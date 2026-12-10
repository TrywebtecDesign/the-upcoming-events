import { Link } from 'react-router-dom'
import { FaPizzaSlice, FaTrophy, FaChalkboardUser, FaArrowRight } from 'react-icons/fa6'
import { px, IMG } from '../data/images'

// "Join the movement" as a boxed call-to-action (container width), not a full-bleed section.
const EYEBROW = 'Join the movement'
const TITLE = 'Celebrating local heroes'
const SHORT = 'Nominate a teacher for our 1st annual Slice of Excellence award and help us throw their class a pizza party.'

const Btns = ({ light = false }) => (
  <div className="b-btns">
    <Link to="/contact-us" className={`btn btn-lg ${light ? 'btn-light' : 'btn-primary'}`}>Nominate a teacher <FaArrowRight /></Link>
    <Link to="/membership" className={`btn btn-lg ${light ? 'btn-ghost-light' : 'btn-outline'}`}>Become a member</Link>
  </div>
)

const Wrap = ({ children, soft = false }) => (
  <section className={`cv-section ${soft ? 'section-soft' : ''}`}><div className="container">{children}</div></section>
)

// 1 — Photo box, text left, buttons right
function B1() {
  return (
    <Wrap>
      <div className="b1" style={{ backgroundImage: `url(${px(IMG.handsUp, 1600)})` }}>
        <div className="b1-copy">
          <span className="eyebrow eyebrow-light">{EYEBROW}</span>
          <h2>{TITLE}</h2>
          <p>{SHORT}</p>
        </div>
        <Btns light />
      </div>
    </Wrap>
  )
}

// 2 — Red gradient box with photo cut-out and decorative rings
function B2() {
  return (
    <Wrap soft>
      <div className="b2">
        <svg className="b2-rings" viewBox="0 0 400 400" aria-hidden="true">
          {[60, 110, 160, 210].map((r) => <circle key={r} cx="0" cy="400" r={r} fill="none" stroke="#fff" strokeOpacity="0.14" />)}
        </svg>
        <div className="b2-copy">
          <span className="b-chip">{EYEBROW}</span>
          <h2>{TITLE}</h2>
          <p>{SHORT}</p>
          <Btns light />
        </div>
        <div className="b2-img"><img src={px(IMG.teacher, 900)} alt="" /></div>
      </div>
    </Wrap>
  )
}

// 3 — Dark box, centred, teacher avatars
function B3() {
  return (
    <Wrap>
      <div className="b3">
        <svg className="b3-wave" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M0 ${200 + i * 12} C 300 ${120 + i * 14}, 600 ${280 + i * 8}, 1200 ${150 + i * 14}`} fill="none" stroke="#fe3231" strokeOpacity={0.12 + i * 0.02} />
          ))}
        </svg>
        <div className="b3-avatars" aria-hidden="true">
          {[IMG.teacher, IMG.teacher2, IMG.teacher3, IMG.handsUp].map((id) => <img key={id} src={px(id, 160)} alt="" />)}
          <span>+</span>
        </div>
        <span className="eyebrow">{EYEBROW}</span>
        <h2 className="cv-white">{TITLE}</h2>
        <p>{SHORT}</p>
        <Btns light />
      </div>
    </Wrap>
  )
}

// 4 — Split box: photo half, red half
function B4() {
  return (
    <Wrap soft>
      <div className="b4">
        <div className="b4-img" style={{ backgroundImage: `url(${px(IMG.teacher3, 1000)})` }}>
          <span className="b4-badge"><FaTrophy /> 1st annual</span>
        </div>
        <div className="b4-copy">
          <span className="b-chip">{EYEBROW}</span>
          <h2>{TITLE}</h2>
          <p>{SHORT}</p>
          <Btns light />
        </div>
      </div>
    </Wrap>
  )
}

// 5 — White box with gradient border and overlapping round photo
function B5() {
  return (
    <Wrap>
      <div className="b5">
        <div className="b5-photo"><img src={px(IMG.teacher2, 500)} alt="" /><span><FaPizzaSlice /></span></div>
        <div className="b5-copy">
          <span className="eyebrow">{EYEBROW}</span>
          <h2>{TITLE}</h2>
          <p>{SHORT}</p>
        </div>
        <Btns />
      </div>
    </Wrap>
  )
}

// 6 — Photo box with frosted panel and 3 mini steps
function B6() {
  const steps = [
    [FaChalkboardUser, 'Nominate'],
    [FaTrophy, 'Vote'],
    [FaPizzaSlice, 'Celebrate'],
  ]
  return (
    <Wrap soft>
      <div className="b6" style={{ backgroundImage: `url(${px(IMG.teacher, 1600)})` }}>
        <div className="b6-panel">
          <span className="eyebrow eyebrow-light">{EYEBROW}</span>
          <h2>{TITLE}</h2>
          <p>{SHORT}</p>
          <div className="b6-steps">
            {steps.map(([Icon, t], i) => (
              <div key={t}><span><Icon /></span><small>0{i + 1}</small><strong>{t}</strong></div>
            ))}
          </div>
          <Btns light />
        </div>
      </div>
    </Wrap>
  )
}

// 7 — Ticket / coupon box
function B7() {
  return (
    <Wrap>
      <div className="b7">
        <div className="b7-stub" style={{ backgroundImage: `url(${px(IMG.pizza, 700)})` }}>
          <div><FaPizzaSlice /><strong>Slice of Excellence</strong><span>Teacher Appreciation Award</span></div>
        </div>
        <div className="b7-body">
          <span className="eyebrow">{EYEBROW}</span>
          <h2>{TITLE}</h2>
          <p>{SHORT}</p>
          <Btns />
        </div>
      </div>
    </Wrap>
  )
}

export const JOIN_CONCEPTS = [
  { name: 'Photo box', desc: 'Rounded box with a classroom photo; copy left, buttons right.', Component: B1 },
  { name: 'Red box + photo cut-out', desc: 'Brand-red gradient box, decorative rings, photo inset on the right.', Component: B2 },
  { name: 'Dark box + teacher avatars', desc: 'Centred dark banner with a row of teacher photos and red line art.', Component: B3 },
  { name: 'Split box', desc: 'Half photo with "1st annual" badge, half red with the message.', Component: B4 },
  { name: 'Bordered card + round photo', desc: 'White card with a gradient border and a round photo with pizza badge.', Component: B5 },
  { name: 'Photo + frosted panel', desc: 'Photo box with a frosted panel: Nominate, Vote, Celebrate.', Component: B6 },
  { name: 'Award ticket', desc: 'Coupon-style box with a pizza stub and perforated edge.', Component: B7 },
]
