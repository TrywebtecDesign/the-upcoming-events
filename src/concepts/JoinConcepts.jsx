import { Link } from 'react-router-dom'
import { px, IMG } from '../data/images'
import { IconStar, IconHeart, IconUser, IconArrow } from '../components/Icons'

const TITLE = 'Celebrating local heroes'
const TEXT =
  'Our 1st annual Slice of Excellence Teacher Appreciation Award recognizes local teachers who go above and beyond, and highlights community events that bring students together.'

const Buttons = ({ light = false }) => (
  <div className="btn-pair">
    <Link to="/contact-us" className={`btn btn-lg ${light ? 'btn-light' : 'btn-primary'}`}>Nominate a teacher</Link>
    <Link to="/membership" className={`btn btn-lg ${light ? 'btn-ghost-light' : 'btn-outline'}`}>Become a member</Link>
  </div>
)

// 1 — Full-bleed photo
function J1() {
  return (
    <section className="j1" style={{ backgroundImage: `url(${px(IMG.handsUp, 1920)})` }}>
      <div className="j1-overlay" />
      <div className="container j1-inner">
        <span className="eyebrow eyebrow-light">Join the movement</span>
        <h2>{TITLE}</h2>
        <p>{TEXT}</p>
        <div className="j1-btns"><Buttons light /></div>
      </div>
    </section>
  )
}

// 2 — Red with diagonal photo
function J2() {
  return (
    <section className="j2">
      <div className="j2-img" style={{ backgroundImage: `url(${px(IMG.teacher, 1200)})` }} />
      <div className="container">
        <div className="j2-copy">
          <span className="j2-eyebrow">Join the movement</span>
          <h2>{TITLE}</h2>
          <p>{TEXT}</p>
          <Buttons light />
        </div>
      </div>
    </section>
  )
}

// 3 — Horizontal card
function J3() {
  return (
    <section className="cv-section section-soft">
      <div className="container">
        <div className="j3-card">
          <div className="j3-img">
            <img src={px(IMG.teacher2, 900)} alt="" />
            <span className="j3-badge">1st annual</span>
          </div>
          <div className="j3-body">
            <span className="eyebrow">Join the movement</span>
            <h2>Slice of Excellence</h2>
            <p>{TEXT}</p>
            <p className="muted">One slice, one smile, one event at a time.</p>
            <Buttons />
          </div>
        </div>
      </div>
    </section>
  )
}

// 4 — Three steps
function J4() {
  const steps = [
    { icon: IconUser, t: 'Nominate', d: 'Tell us about a teacher who goes above and beyond.' },
    { icon: IconStar, t: 'Vote', d: 'The community votes for this year’s winner.' },
    { icon: IconHeart, t: 'Celebrate', d: 'We sponsor a pizza party for the winning class.' },
  ]
  return (
    <section className="cv-section cv-dark">
      <div className="container">
        <div className="j4-head">
          <div>
            <span className="eyebrow">Join the movement</span>
            <h2 className="cv-white">Slice of Excellence: {TITLE.toLowerCase()}</h2>
          </div>
          <Link to="/contact-us" className="btn btn-primary btn-lg">Nominate a teacher <IconArrow width={18} height={18} /></Link>
        </div>
        <div className="j4-steps">
          {steps.map((s, i) => (
            <div key={s.t} className="j4-step">
              <span className="j4-n">{i + 1}</span>
              <s.icon width={28} height={28} />
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
          <div className="j4-photo" style={{ backgroundImage: `url(${px(IMG.pizza, 700)})` }} />
        </div>
      </div>
    </section>
  )
}

// 5 — 50/50 split
function J5() {
  return (
    <section className="j5">
      <div className="j5-img" style={{ backgroundImage: `url(${px(IMG.teacher3, 1200)})` }} />
      <div className="j5-copy">
        <span className="j2-eyebrow">Join the movement</span>
        <h2>{TITLE}</h2>
        <p>{TEXT}</p>
        <Buttons light />
      </div>
    </section>
  )
}

// 6 — Marquee
function J6() {
  const words = ['Teachers', 'Students', 'Community', 'One slice at a time', 'Local heroes']
  const line = [...words, ...words, ...words]
  return (
    <section className="cv-section j6">
      <div className="container j6-top">
        <span className="eyebrow">Join the movement</span>
        <h2>Celebrate the teachers who make <span className="hl-ink">your city</span> better.</h2>
        <p className="lead">{TEXT}</p>
        <Buttons />
      </div>
      <div className="j6-marquee" aria-hidden="true">
        <div className="j6-track">
          {line.map((w, i) => <span key={i}>{w}<b>&bull;</b></span>)}
        </div>
      </div>
    </section>
  )
}

// 7 — Polaroid collage
function J7() {
  const pics = [
    [IMG.teacher, 'Teachers'],
    [IMG.pizza, 'Pizza party'],
    [IMG.handsUp, 'Students'],
  ]
  return (
    <section className="cv-section section-soft">
      <div className="container j7">
        <div>
          <span className="eyebrow">Join the movement</span>
          <h2>{TITLE}</h2>
          <p>{TEXT}</p>
          <p className="muted">One slice, one smile, one event at a time.</p>
          <Buttons />
        </div>
        <div className="j7-collage" aria-hidden="true">
          {pics.map(([id, cap], i) => (
            <figure key={id} className={`j7-p j7-p${i}`}>
              <img src={px(id, 500)} alt="" />
              <figcaption>{cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export const JOIN_CONCEPTS = [
  { name: 'Full-bleed photo', desc: 'Classroom photo across the full width with a dark overlay.', Component: J1 },
  { name: 'Red with angled photo', desc: 'Brand-red block with a photo cut on a diagonal.', Component: J2 },
  { name: 'Feature card', desc: 'White card with photo, "1st annual" badge and copy.', Component: J3 },
  { name: 'How it works: 3 steps', desc: 'Dark section: Nominate, Vote, Celebrate, plus a photo.', Component: J4 },
  { name: '50/50 split', desc: 'Half photo, half red panel with the message.', Component: J5 },
  { name: 'Moving word band', desc: 'Big headline with a scrolling band of words underneath.', Component: J6 },
  { name: 'Photo collage', desc: 'Three tilted snapshot photos beside the copy.', Component: J7 },
]
