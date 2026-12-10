import { Link } from 'react-router-dom'
import { px, IMG } from '../data/images'
import { IconUser, IconLock, IconCalendar, IconHeart, IconArrow } from '../components/Icons'

const STEPS = [
  { icon: IconUser, title: 'Create your free account', text: 'Name, email and password. No card needed for this step.', meta: 'Under 1 minute' },
  { icon: IconLock, title: 'Unlock full access', text: '$19.99 a year through Authorize.net’s secure checkout. Cancel anytime.', meta: 'Secure checkout' },
  { icon: IconCalendar, title: 'Explore your city', text: 'Every event by date and category, in any city we cover, right away.', meta: 'Instant access' },
  { icon: IconHeart, title: 'Pick your favourites', text: 'Choose about three categories and see those events highlighted first.', meta: 'Change anytime' },
]
const n2 = (i) => String(i + 1).padStart(2, '0')

const Head = ({ light = false, center = true }) => (
  <div className={`section-head ${center ? 'center-head' : ''}`}>
    <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>How it works</span>
    <h2 className={light ? 'cv-white' : ''}>Four steps to your next plan</h2>
  </div>
)

const Cta = ({ light = false }) => (
  <div className="t-cta">
    <Link to="/signup" className={`btn btn-lg ${light ? 'btn-light' : 'btn-primary'}`}>Start with step 1 <IconArrow width={18} height={18} /></Link>
  </div>
)

/* ---------- Decorative SVG backgrounds ---------- */
const DotGrid = ({ id, color = '#141414', opacity = 0.08 }) => (
  <svg className="t-bg" aria-hidden="true">
    <defs>
      <pattern id={id} width="26" height="26" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.6" fill={color} opacity={opacity} />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
)

const Contours = ({ color = '#d81b1a' }) => (
  <svg className="t-bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {Array.from({ length: 14 }, (_, i) => (
      <path
        key={i}
        d={`M-50 ${120 + i * 48} C 200 ${40 + i * 52}, 380 ${260 + i * 40}, 620 ${150 + i * 46} S 1000 ${20 + i * 55}, 1260 ${180 + i * 44}`}
        fill="none"
        stroke={color}
        strokeOpacity={0.07 + (i % 3) * 0.03}
        strokeWidth="1.5"
      />
    ))}
  </svg>
)

const Rings = () => (
  <svg className="t-bg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="t2g" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fe3231" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#fe3231" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="1050" cy="80" r="320" fill="url(#t2g)" />
    <circle cx="120" cy="680" r="260" fill="url(#t2g)" opacity="0.6" />
    {[120, 200, 280, 360, 440].map((r) => (
      <circle key={r} cx="1050" cy="80" r={r} fill="none" stroke="#fff" strokeOpacity="0.06" />
    ))}
  </svg>
)

const Waves = () => (
  <svg className="t-bg" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 80 C 240 140 480 20 720 70 S 1200 150 1440 60 V0 H0Z" fill="#fff" opacity="0.08" />
    <path d="M0 40 C 300 110 560 0 860 50 S 1260 120 1440 30 V0 H0Z" fill="#fff" opacity="0.08" />
    <path d="M0 620 C 260 560 520 680 780 630 S 1220 560 1440 640 V700 H0Z" fill="#000" opacity="0.12" />
    <path d="M0 660 C 320 610 600 700 900 650 S 1260 620 1440 670 V700 H0Z" fill="#000" opacity="0.12" />
  </svg>
)

const Blobs = () => (
  <svg className="t-bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M980 60c110 40 190 160 150 270s-180 150-290 110-160-170-120-270 150-150 260-110z" fill="#fe3231" opacity="0.08" />
    <path d="M120 520c90-30 210 10 240 100s-40 190-140 210-200-30-220-120 30-160 120-190z" fill="#141414" opacity="0.05" />
    <circle cx="1100" cy="680" r="70" fill="none" stroke="#fe3231" strokeOpacity="0.25" strokeDasharray="4 8" strokeWidth="2" />
    <circle cx="80" cy="120" r="44" fill="none" stroke="#141414" strokeOpacity="0.15" strokeDasharray="2 6" strokeWidth="2" />
  </svg>
)

const Diagonals = () => (
  <svg className="t-bg" aria-hidden="true">
    <defs>
      <pattern id="t6d" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="18" stroke="#141414" strokeOpacity="0.05" strokeWidth="2" />
      </pattern>
      <linearGradient id="t6fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="1" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <mask id="t6m"><rect width="100%" height="100%" fill="url(#t6fade)" /></mask>
    </defs>
    <rect width="100%" height="100%" fill="url(#t6d)" mask="url(#t6m)" />
  </svg>
)

/* ---------- 1 — Curved path ---------- */
function T1() {
  return (
    <section className="cv-section t-wrap">
      <DotGrid id="t1dots" />
      <div className="container t-rel">
        <Head />
        <div className="t1">
          <svg className="t1-path" viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="t1g" x1="0" x2="1">
                <stop offset="0" stopColor="#d81b1a" />
                <stop offset="1" stopColor="#141414" />
              </linearGradient>
            </defs>
            <path d="M60 60 C 200 60 220 180 375 180 S 540 60 625 60 S 800 180 940 180" fill="none" stroke="url(#t1g)" strokeWidth="3" strokeDasharray="10 10" />
          </svg>
          {STEPS.map((s, i) => (
            <div key={s.title} className={`t1-step ${i % 2 ? 'low' : ''}`}>
              <div className="t1-node"><s.icon /><span>{n2(i)}</span></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="tl-meta">{s.meta}</span>
            </div>
          ))}
        </div>
        <Cta />
      </div>
    </section>
  )
}

/* ---------- 2 — Dark glow ---------- */
function T2() {
  return (
    <section className="cv-section cv-dark t-wrap t2-wrap">
      <Rings />
      <div className="container t-rel">
        <Head light />
        <div className="t2">
          <div className="t2-line" aria-hidden="true"><span /></div>
          {STEPS.map((s, i) => (
            <div key={s.title} className="t2-card">
              <div className="t2-num">{n2(i)}</div>
              <s.icon />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="t2-meta">{s.meta}</span>
            </div>
          ))}
        </div>
        <Cta />
      </div>
    </section>
  )
}

/* ---------- 3 — Vertical spine ---------- */
function T3() {
  return (
    <section className="cv-section t-wrap section-soft">
      <Contours />
      <div className="container t-rel">
        <Head />
        <ol className="t3">
          {STEPS.map((s, i) => (
            <li key={s.title} className={`t3-item ${i % 2 ? 'right' : 'left'}`}>
              <div className="t3-card">
                <span className="t3-big">{n2(i)}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="tl-meta">{s.meta}</span>
              </div>
              <div className="t3-dot"><s.icon /></div>
            </li>
          ))}
        </ol>
        <Cta />
      </div>
    </section>
  )
}

/* ---------- 4 — Red staircase ---------- */
function T4() {
  return (
    <section className="cv-section t-wrap t4-wrap">
      <Waves />
      <div className="container t-rel">
        <div className="section-head center-head">
          <span className="t4-eyebrow">How it works</span>
          <h2 className="cv-white">From sign-up to your next plan in four steps</h2>
        </div>
        <div className="t4">
          {STEPS.map((s, i) => (
            <div key={s.title} className="t4-step" style={{ '--i': i }}>
              <div className="t4-card">
                <div className="t4-top"><s.icon /><span>Step {n2(i)}</span></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
              <div className="t4-bar" />
            </div>
          ))}
        </div>
        <Cta light />
      </div>
    </section>
  )
}

/* ---------- 5 — Outline numerals + photo ---------- */
function T5() {
  return (
    <section className="cv-section t-wrap">
      <Blobs />
      <div className="container t-rel t5">
        <div className="t5-side">
          <Head center={false} />
          <p className="lead">Most members are browsing their city&rsquo;s full list within two minutes of signing up.</p>
          <div className="t5-photo">
            <img src={px(IMG.phone, 800)} alt="" />
            <div className="t5-chip"><strong>2 min</strong> average sign-up</div>
          </div>
        </div>
        <ol className="t5-list">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="t5-num">{n2(i)}</span>
              <div className="t5-body">
                <h3><s.icon width={20} height={20} /> {s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
          <li className="t5-last"><Link to="/signup" className="btn btn-primary btn-lg">Start with step 1 <IconArrow width={18} height={18} /></Link></li>
        </ol>
      </div>
    </section>
  )
}

/* ---------- 6 — Progress bar + chevron cards ---------- */
function T6() {
  return (
    <section className="cv-section t-wrap">
      <Diagonals />
      <div className="container t-rel">
        <Head />
        <div className="t6-progress" aria-hidden="true">
          {STEPS.map((s, i) => <span key={s.title} style={{ '--i': i }} />)}
        </div>
        <div className="t6">
          {STEPS.map((s, i) => (
            <div key={s.title} className="t6-card">
              <div className="t6-head">
                <span className="t6-icon"><s.icon /></span>
                <span className="t6-step">{n2(i)}<small>/04</small></span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="tl-meta">{s.meta}</span>
              {i < STEPS.length - 1 && <span className="t6-chev" aria-hidden="true"><IconArrow width={18} height={18} /></span>}
            </div>
          ))}
        </div>
        <Cta />
      </div>
    </section>
  )
}

/* ---------- 7 — Orbit ---------- */
function T7() {
  return (
    <section className="cv-section cv-dark t-wrap t7-wrap">
      <DotGrid id="t7dots" color="#ffffff" opacity={0.08} />
      <div className="container t-rel">
        <Head light />
        <div className="t7">
          <svg className="t7-orbit" viewBox="0 0 600 600" aria-hidden="true">
            <circle cx="300" cy="300" r="230" fill="none" stroke="#fe3231" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="6 10" />
            <circle cx="300" cy="300" r="150" fill="none" stroke="#fff" strokeOpacity="0.08" />
            <circle cx="300" cy="70" r="7" fill="#fe3231" />
          </svg>
          <div className="t7-core">
            <span>Full access</span>
            <strong>$19.99</strong>
            <span>per year</span>
          </div>
          {STEPS.map((s, i) => (
            <div key={s.title} className={`t7-step t7-p${i}`}>
              <div className="t7-icon"><s.icon /><b>{i + 1}</b></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <Cta />
      </div>
    </section>
  )
}

export const TIMELINE_CONCEPTS = [
  { name: 'Curved path', desc: 'Dashed gradient path weaving through the four steps, dot-grid background.', Component: T1 },
  { name: 'Dark glow', desc: 'Dark section with red glows and rings, glass cards on a glowing line.', Component: T2 },
  { name: 'Vertical spine', desc: 'Alternating cards along a centre line over topographic contour lines.', Component: T3 },
  { name: 'Red staircase', desc: 'Brand-red section with wave layers; steps rise like a staircase.', Component: T4 },
  { name: 'Outline numerals + photo', desc: 'Giant outlined numbers beside a photo, soft blob shapes behind.', Component: T5 },
  { name: 'Progress cards', desc: 'Segmented progress bar over cards linked by arrows, diagonal-line texture.', Component: T6 },
  { name: 'Orbit', desc: 'Steps orbiting the price on a dashed ring, dark dot-grid background.', Component: T7 },
]
