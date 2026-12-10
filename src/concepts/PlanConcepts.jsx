import { Link } from 'react-router-dom'
import { px, IMG } from '../data/images'
import { IconCheck, IconLock, IconGlobe, IconCalendar, IconLayers, IconHeart, IconStar, IconArrow } from '../components/Icons'

const FEATURES = [
  { icon: IconStar, label: 'Weekly featured events (5 per city)', text: 'Picked by our team, refreshed every week.', free: true },
  { icon: IconGlobe, label: 'Every event in every city', text: 'Full lists for 450+ cities, not just five.', free: false },
  { icon: IconCalendar, label: 'Date calendar and category filters', text: 'Find something for tonight or next weekend.', free: false },
  { icon: IconLayers, label: 'Full event details, tickets and links', text: 'Times, venues, tickets, videos and sponsors.', free: false },
  { icon: IconHeart, label: 'Favourite categories highlighted', text: 'Your picks first, in every city.', free: false },
]

const Mark = ({ on }) => (on ? <IconCheck className="p-yes" /> : <IconLock className="p-no" />)

const Head = ({ light = false, center = true }) => (
  <div className={`section-head ${center ? 'center-head' : ''}`}>
    <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>What members get</span>
    <h2 className={light ? 'cv-white' : ''}>Free visitors see five events. Members see them all.</h2>
  </div>
)

const Login = ({ light = false }) => (
  <p className={`small center p-login ${light ? 'is-light' : ''}`}>Already a member? <Link to="/login">Log in</Link></p>
)

/* 1 — Two plan cards over a photo band */
function P1() {
  return (
    <section className="p1">
      <div className="p1-band" style={{ backgroundImage: `url(${px(IMG.crowdDay, 1920)})` }}><div className="p1-shade" /></div>
      <div className="container p1-inner">
        <Head light />
        <div className="p1-cards">
          <div className="p1-card">
            <span className="p1-plan">Free visitor</span>
            <p className="p1-price">$0</p>
            <p className="muted">See what&rsquo;s on before you decide.</p>
            <ul>{FEATURES.map((f) => <li key={f.label} className={f.free ? '' : 'off'}><Mark on={f.free} /> {f.label}</li>)}</ul>
            <Link to="/states" className="btn btn-outline btn-block">Browse featured events</Link>
          </div>
          <div className="p1-card p1-member">
            <span className="p1-ribbon">Best value</span>
            <span className="p1-plan">Member</span>
            <p className="p1-price">$19.99<span>/year</span></p>
            <p>Every event, every city. Cancel anytime.</p>
            <ul>{FEATURES.map((f) => <li key={f.label}><Mark on /> {f.label}</li>)}</ul>
            <Link to="/signup" className="btn btn-primary btn-block btn-lg">Sign up</Link>
            <Login light />
          </div>
        </div>
      </div>
    </section>
  )
}

/* 2 — Premium comparison table with highlighted column */
function P2() {
  return (
    <section className="cv-section section-soft t-wrap">
      <svg className="t-bg" aria-hidden="true"><defs><pattern id="p2d" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#141414" opacity="0.07" /></pattern></defs><rect width="100%" height="100%" fill="url(#p2d)" /></svg>
      <div className="container t-rel">
        <Head />
        <div className="p2">
          <div className="p2-row p2-headrow">
            <div />
            <div className="p2-col"><strong>Free</strong><span>$0</span></div>
            <div className="p2-col p2-hi p2-hi-top"><span className="p2-tag">Recommended</span><strong>Member</strong><span>$19.99/yr</span></div>
          </div>
          {FEATURES.map((f) => (
            <div key={f.label} className="p2-row">
              <div className="p2-feat"><f.icon /><div><strong>{f.label}</strong><small>{f.text}</small></div></div>
              <div className="p2-col"><Mark on={f.free} /></div>
              <div className="p2-col p2-hi"><Mark on /></div>
            </div>
          ))}
          <div className="p2-row p2-footrow">
            <div />
            <div className="p2-col"><Link to="/states" className="text-link">Browse free</Link></div>
            <div className="p2-col p2-hi p2-hi-bottom"><Link to="/signup" className="btn btn-primary btn-block">Sign up</Link></div>
          </div>
        </div>
        <Login />
      </div>
    </section>
  )
}

/* 3 — Photo with overlapping card */
function P3() {
  return (
    <section className="cv-section">
      <div className="container p3">
        <div className="p3-img" style={{ backgroundImage: `url(${px(IMG.couple, 1400)})` }}>
          <div className="p3-quote">&ldquo;We found three things to do this weekend in five minutes.&rdquo;</div>
        </div>
        <div className="p3-card">
          <span className="eyebrow">What members get</span>
          <h2>Free visitors see five. Members see them all.</h2>
          <ul className="p3-list">
            {FEATURES.map((f) => (
              <li key={f.label}>
                <span className="p3-ico"><f.icon /></span>
                <span>{f.label}</span>
                {f.free ? <span className="p3-free">Free</span> : <span className="p3-mem">Members</span>}
              </li>
            ))}
          </ul>
          <div className="p3-foot">
            <p className="cv-price">$19.99<span>/year</span></p>
            <Link to="/signup" className="btn btn-primary btn-lg">Sign up</Link>
          </div>
          <Login />
        </div>
      </div>
    </section>
  )
}

/* 4 — Dark spotlight */
function P4() {
  return (
    <section className="cv-section cv-dark t-wrap p4-wrap">
      <svg className="t-bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><radialGradient id="p4g"><stop offset="0" stopColor="#fe3231" stopOpacity="0.5" /><stop offset="1" stopColor="#fe3231" stopOpacity="0" /></radialGradient></defs>
        <ellipse cx="760" cy="420" rx="420" ry="320" fill="url(#p4g)" />
        <path d="M760 -50 L560 900 M760 -50 L960 900" stroke="#fff" strokeOpacity="0.05" strokeWidth="120" />
      </svg>
      <div className="container t-rel p4">
        <div className="p4-copy">
          <span className="eyebrow eyebrow-light">What members get</span>
          <h2 className="cv-white">Free visitors see five events. Members see them all.</h2>
          <div className="p4-free">
            <strong>Free visitor</strong>
            <span>5 featured events per city, refreshed weekly.</span>
          </div>
        </div>
        <div className="p4-card">
          <div className="p4-top">
            <span>Member</span>
            <p className="cv-price is-light">$19.99<span>/year</span></p>
          </div>
          <ul>{FEATURES.map((f) => <li key={f.label}><f.icon /> <div><strong>{f.label}</strong><small>{f.text}</small></div></li>)}</ul>
          <Link to="/signup" className="btn btn-primary btn-block btn-lg">Sign up</Link>
          <Login light />
        </div>
      </div>
    </section>
  )
}

/* 5 — Feature rows with status pills + sticky price bar */
function P5() {
  return (
    <section className="cv-section">
      <div className="container">
        <Head />
        <div className="p5">
          {FEATURES.map((f, i) => (
            <div key={f.label} className="p5-row">
              <span className="p5-n">{String(i + 1).padStart(2, '0')}</span>
              <span className="p5-ico"><f.icon /></span>
              <div className="p5-text"><strong>{f.label}</strong><span>{f.text}</span></div>
              <div className="p5-pills">
                <span className={`p5-pill ${f.free ? 'yes' : 'no'}`}>{f.free ? <IconCheck width={14} height={14} /> : <IconLock width={14} height={14} />} Free</span>
                <span className="p5-pill yes red"><IconCheck width={14} height={14} /> Member</span>
              </div>
            </div>
          ))}
        </div>
        <div className="p5-bar">
          <img src={px(IMG.phone, 300)} alt="" />
          <div><strong>Full access, $19.99/year</strong><span>Renews yearly. Cancel anytime.</span></div>
          <Link to="/signup" className="btn btn-light btn-lg">Sign up <IconArrow width={18} height={18} /></Link>
        </div>
        <Login />
      </div>
    </section>
  )
}

/* 6 — Split: free vs member */
function P6() {
  return (
    <section className="p6">
      <div className="p6-side p6-free">
        <div className="p6-in">
          <span className="eyebrow">Free visitor</span>
          <h3>See a taste</h3>
          <ul>{FEATURES.map((f) => <li key={f.label} className={f.free ? '' : 'off'}><Mark on={f.free} /> {f.label}</li>)}</ul>
          <p className="p6-price">$0</p>
        </div>
      </div>
      <div className="p6-vs">vs</div>
      <div className="p6-side p6-mem" style={{ backgroundImage: `url(${px(IMG.crowdNight, 1200)})` }}>
        <div className="p6-in">
          <span className="eyebrow eyebrow-light">Member</span>
          <h3>See everything</h3>
          <ul>{FEATURES.map((f) => <li key={f.label}><Mark on /> {f.label}</li>)}</ul>
          <p className="p6-price">$19.99<span>/year</span></p>
          <Link to="/signup" className="btn btn-light btn-lg">Sign up</Link>
          <Login light />
        </div>
      </div>
    </section>
  )
}

/* 7 — Value stack receipt */
function P7() {
  const values = ['Every event in every city', 'Date calendar and filters', 'Full details, tickets and links', 'Favourite categories first', 'Weekly featured picks']
  return (
    <section className="cv-section section-soft">
      <div className="container p7">
        <div className="p7-collage" aria-hidden="true">
          <img className="p7-a" src={px(IMG.family, 600)} alt="" />
          <img className="p7-b" src={px(IMG.market, 600)} alt="" />
          <img className="p7-c" src={px(IMG.crowdNight, 600)} alt="" />
        </div>
        <div className="p7-receipt">
          <span className="p7-title">Your membership</span>
          <p className="p7-sub">Free visitors see 5 events per city. Members get everything below.</p>
          <ul>
            {values.map((v) => (
              <li key={v}><span>{v}</span><i /><IconCheck width={18} height={18} /></li>
            ))}
          </ul>
          <div className="p7-total">
            <span>Total per year</span>
            <strong>$19.99</strong>
          </div>
          <p className="p7-note">That&rsquo;s $1.67 a month. Cancel anytime.</p>
          <Link to="/signup" className="btn btn-primary btn-block btn-lg">Sign up</Link>
          <Login />
          <div className="p7-zig" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

export const PLAN_CONCEPTS = [
  { name: 'Two plan cards', desc: 'Free and Member plans side by side over a full-width photo band.', Component: P1 },
  { name: 'Premium comparison table', desc: 'Member column highlighted top to bottom, with the sign-up button at its foot.', Component: P2 },
  { name: 'Photo + floating card', desc: 'Large photo with a testimonial, overlapped by the comparison card.', Component: P3 },
  { name: 'Dark spotlight', desc: 'The member card lit by a red glow; free plan shown as a quiet note.', Component: P4 },
  { name: 'Feature rows + price bar', desc: 'Each feature with Free / Member status pills, then a red price bar.', Component: P5 },
  { name: 'Free vs member split', desc: 'Two halves, light and photo-dark, with a "vs" badge in the middle.', Component: P6 },
  { name: 'Value receipt', desc: 'A receipt listing everything included, total $19.99, beside a photo collage.', Component: P7 },
]
