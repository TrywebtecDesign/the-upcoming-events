import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaMagnifyingGlass, FaLocationDot, FaChevronDown, FaFire } from 'react-icons/fa6'
import { STATES, citiesIn } from '../data/places'
import { featuredFor } from '../data/events'
import { px, IMG } from '../data/images'

const ABBR = {
  alabama: 'AL', alaska: 'AK', arizona: 'AZ', arkansas: 'AR', california: 'CA', colorado: 'CO', connecticut: 'CT', delaware: 'DE',
  'district-of-columbia': 'DC', florida: 'FL', georgia: 'GA', hawaii: 'HI', idaho: 'ID', illinois: 'IL', indiana: 'IN', iowa: 'IA',
  kansas: 'KS', kentucky: 'KY', louisiana: 'LA', maine: 'ME', maryland: 'MD', massachusetts: 'MA', michigan: 'MI', minnesota: 'MN',
  mississippi: 'MS', missouri: 'MO', montana: 'MT', nebraska: 'NE', nevada: 'NV', 'new-hampshire': 'NH', 'new-jersey': 'NJ',
  'new-mexico': 'NM', 'new-york': 'NY', 'north-carolina': 'NC', 'north-dakota': 'ND', ohio: 'OH', oklahoma: 'OK', oregon: 'OR',
  pennsylvania: 'PA', 'rhode-island': 'RI', 'south-carolina': 'SC', 'south-dakota': 'SD', tennessee: 'TN', texas: 'TX', utah: 'UT',
  vermont: 'VT', virginia: 'VA', washington: 'WA', 'west-virginia': 'WV', wisconsin: 'WI', wyoming: 'WY',
}

const REGIONS = [
  { key: 'West', image: IMG.crowdDay, states: ['AK', 'AZ', 'CA', 'CO', 'HI', 'ID', 'MT', 'NV', 'NM', 'OR', 'UT', 'WA', 'WY'] },
  { key: 'Midwest', image: IMG.family, states: ['IL', 'IN', 'IA', 'KS', 'MI', 'MN', 'MO', 'NE', 'ND', 'OH', 'SD', 'WI'] },
  { key: 'South', image: IMG.market, states: ['AL', 'AR', 'DE', 'DC', 'FL', 'GA', 'KY', 'LA', 'MD', 'MS', 'NC', 'OK', 'SC', 'TN', 'TX', 'VA', 'WV'] },
  { key: 'Northeast', image: IMG.crowdNight, states: ['CT', 'ME', 'MA', 'NH', 'NJ', 'NY', 'PA', 'RI', 'VT'] },
]

// Tile-grid map positions [column, row] (12 x 8)
const GRID = {
  AK: [0, 0], ME: [11, 0], WI: [6, 1], VT: [10, 1], NH: [11, 1],
  WA: [1, 2], ID: [2, 2], MT: [3, 2], ND: [4, 2], MN: [5, 2], IL: [6, 2], MI: [7, 2], NY: [9, 2], MA: [10, 2],
  OR: [1, 3], NV: [2, 3], WY: [3, 3], SD: [4, 3], IA: [5, 3], IN: [6, 3], OH: [7, 3], PA: [8, 3], NJ: [9, 3], CT: [10, 3], RI: [11, 3],
  CA: [1, 4], UT: [2, 4], CO: [3, 4], NE: [4, 4], MO: [5, 4], KY: [6, 4], WV: [7, 4], VA: [8, 4], MD: [9, 4], DE: [10, 4],
  AZ: [2, 5], NM: [3, 5], KS: [4, 5], AR: [5, 5], TN: [6, 5], NC: [7, 5], SC: [8, 5], DC: [9, 5],
  OK: [4, 6], LA: [5, 6], MS: [6, 6], AL: [7, 6], GA: [8, 6],
  HI: [0, 7], TX: [4, 7], FL: [9, 7],
}

const ALL = STATES.map((s) => ({ ...s, abbr: ABBR[s.slug], cities: citiesIn(s.slug).length }))
const BY_ABBR = Object.fromEntries(ALL.map((s) => [s.abbr, s]))
const Count = ({ n }) => (n ? <span className="s-count">{n} {n === 1 ? 'city' : 'cities'}</span> : <span className="s-soon">Coming soon</span>)

const Head = ({ light = false, children }) => (
  <div className="s-head">
    <div>
      <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>Browse all states</span>
      <h2 className={light ? 'cv-white' : ''}>Pick a state to see what&rsquo;s on</h2>
    </div>
    {children}
  </div>
)

/* 1 — Region tabs + state cards */
function S1() {
  const [r, setR] = useState(0)
  const region = REGIONS[r]
  return (
    <section className="cv-section">
      <div className="container">
        <Head>
          <div className="s1-tabs" role="tablist">
            {REGIONS.map((x, i) => (
              <button key={x.key} role="tab" aria-selected={i === r} className={i === r ? 'on' : ''} onClick={() => setR(i)}>{x.key}<small>{x.states.length}</small></button>
            ))}
          </div>
        </Head>
        <div className="s1-grid">
          {region.states.map((a) => BY_ABBR[a]).sort((x, y) => x.name.localeCompare(y.name)).map((s) => (
            <Link key={s.slug} to={`/states-1/${s.slug}`} className={`s1-card ${s.cities ? 'live' : ''}`}>
              <span className="s1-abbr">{s.abbr}</span>
              <span className="s1-name">{s.name}</span>
              <Count n={s.cities} />
              <FaArrowRight className="s1-arrow" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 2 — Featured photo tiles + compact pills */
function S2() {
  const featured = [...ALL].sort((a, b) => b.cities - a.cities).slice(0, 5)
  return (
    <section className="cv-section section-soft">
      <div className="container">
        <Head />
        <div className="s2-feat">
          {featured.map((s, i) => {
            const city = citiesIn(s.slug)[0]
            return (
              <Link key={s.slug} to={`/states-1/${s.slug}`} className={`s2-tile ${i === 0 ? 'big' : ''}`}>
                <img src={px(featuredFor(city.slug)[0].image, i === 0 ? 900 : 500)} alt="" loading="lazy" />
                <div><span className="s2-abbr">{s.abbr}</span><strong>{s.name}</strong><Count n={s.cities} /></div>
              </Link>
            )
          })}
        </div>
        <h3 className="s2-sub">All states &amp; DC</h3>
        <div className="s2-pills">
          {ALL.map((s) => (
            <Link key={s.slug} to={`/states-1/${s.slug}`} className={`s2-pill ${s.cities ? 'live' : ''}`}>
              {s.name}{s.cities > 0 && <b>{s.cities}</b>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 3 — US tile-grid map */
function S3() {
  const [hover, setHover] = useState(null)
  const h = hover && BY_ABBR[hover]
  return (
    <section className="cv-section">
      <div className="container s3">
        <div className="s3-side">
          <Head />
          <div className="s3-info">
            {h ? (
              <>
                <span className="s3-big">{h.abbr}</span>
                <strong>{h.name}</strong>
                <Count n={h.cities} />
                {h.cities > 0 && <p>{citiesIn(h.slug).map((c) => c.name).join(' · ')}</p>}
              </>
            ) : (
              <p className="muted">Hover a state to preview it, click to open. Red states have live events now.</p>
            )}
          </div>
          <div className="s3-legend"><span className="live" /> Live events <span /> Coming soon</div>
        </div>
        <div className="s3-map">
          {Object.entries(GRID).map(([a, [c, r]]) => {
            const s = BY_ABBR[a]
            return (
              <Link
                key={a}
                to={`/states-1/${s.slug}`}
                className={`s3-tile ${s.cities ? 'live' : ''}`}
                style={{ gridColumn: c + 1, gridRow: r + 1 }}
                onMouseEnter={() => setHover(a)}
                onFocus={() => setHover(a)}
                onMouseLeave={() => setHover(null)}
                aria-label={s.name}
              >
                {a}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* 4 — A–Z jump bar + cards */
function S4() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  const groups = ALL.reduce((acc, s) => ({ ...acc, [s.name[0]]: [...(acc[s.name[0]] || []), s] }), {})
  return (
    <section className="cv-section">
      <div className="container">
        <Head />
        <nav className="s4-bar" aria-label="Jump to letter">
          {letters.map((l) => (groups[l] ? <a key={l} href={`#s4-${l}`}>{l}</a> : <span key={l}>{l}</span>))}
        </nav>
        <div className="s4-groups">
          {Object.entries(groups).map(([l, list]) => (
            <div key={l} id={`s4-${l}`} className="s4-group">
              <span className="s4-letter">{l}</span>
              <div className="s4-cards">
                {list.map((s) => (
                  <Link key={s.slug} to={`/states-1/${s.slug}`} className="s4-card">
                    <FaLocationDot />
                    <span>{s.name}</span>
                    <Count n={s.cities} />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 5 — Search + filter over a photo band */
function S5() {
  const [q, setQ] = useState('')
  const [liveOnly, setLiveOnly] = useState(false)
  const list = ALL.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()) && (!liveOnly || s.cities))
  return (
    <section className="s5">
      <div className="s5-band" style={{ backgroundImage: `url(${px(IMG.crowdNight, 1920)})` }}>
        <div className="s5-shade" />
        <div className="container s5-top">
          <span className="eyebrow eyebrow-light">Browse all states</span>
          <h2 className="cv-white">Where are you looking?</h2>
          <label className="s5-search">
            <FaMagnifyingGlass />
            <span className="sr-only">Search states</span>
            <input placeholder="Type a state…" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <div className="s5-filters">
            <button className={!liveOnly ? 'on' : ''} onClick={() => setLiveOnly(false)}>All 51</button>
            <button className={liveOnly ? 'on' : ''} onClick={() => setLiveOnly(true)}><FaFire /> With live events</button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="s5-list">
          {list.map((s) => (
            <Link key={s.slug} to={`/states-1/${s.slug}`} className="s5-row">
              <span className="s5-abbr">{s.abbr}</span>
              <span className="s5-name">{s.name}</span>
              <Count n={s.cities} />
              <FaArrowRight className="s5-arrow" />
            </Link>
          ))}
          {!list.length && <p className="empty">No state matches &ldquo;{q}&rdquo;.</p>}
        </div>
      </div>
    </section>
  )
}

/* 6 — Data view: bar chart of active states + compact columns */
function S6() {
  const active = ALL.filter((s) => s.cities).sort((a, b) => b.cities - a.cities)
  const max = active[0]?.cities || 1
  return (
    <section className="cv-section cv-dark">
      <div className="container">
        <Head light />
        <div className="s6">
          <div className="s6-chart">
            <h3><FaFire /> Most active right now</h3>
            {active.map((s) => (
              <Link key={s.slug} to={`/states-1/${s.slug}`} className="s6-bar">
                <span className="s6-name">{s.name}</span>
                <span className="s6-track"><span style={{ width: `${(s.cities / max) * 100}%` }} /></span>
                <span className="s6-n">{s.cities}</span>
              </Link>
            ))}
          </div>
          <div className="s6-all">
            <h3>All states</h3>
            <ul>
              {ALL.map((s) => (
                <li key={s.slug}><Link to={`/states-1/${s.slug}`} className={s.cities ? 'live' : ''}>{s.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 7 — Region accordion with photo headers */
function S7() {
  const [open, setOpen] = useState(0)
  const regions = useMemo(() => REGIONS.map((r) => ({ ...r, list: r.states.map((a) => BY_ABBR[a]).sort((x, y) => x.name.localeCompare(y.name)) })), [])
  return (
    <section className="cv-section section-soft">
      <div className="container">
        <Head />
        <div className="s7">
          {regions.map((r, i) => {
            const live = r.list.reduce((n, s) => n + s.cities, 0)
            return (
              <div key={r.key} className={`s7-item ${open === i ? 'open' : ''}`}>
                <button className="s7-head" style={{ backgroundImage: `url(${px(r.image, 1400)})` }} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span className="s7-title">{r.key}</span>
                  <span className="s7-meta">{r.list.length} states · {live} cities live</span>
                  <FaChevronDown className="s7-chev" />
                </button>
                <div className="s7-body"><div>
                  <div className="s7-grid">
                    {r.list.map((s) => (
                      <Link key={s.slug} to={`/states-1/${s.slug}`} className={s.cities ? 'live' : ''}>
                        <span>{s.name}</span>
                        {s.cities > 0 && <b>{s.cities}</b>}
                      </Link>
                    ))}
                  </div>
                </div></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export const STATES_CONCEPTS = [
  { name: 'Region tabs + state cards', desc: 'West / Midwest / South / Northeast tabs; cards with abbreviation and city count.', Component: S1 },
  { name: 'Featured photo tiles + pills', desc: 'Busiest states as photo tiles, then every state as a compact pill.', Component: S2 },
  { name: 'US tile map', desc: 'Interactive tile-grid map of the US; states with events in red, hover preview.', Component: S3 },
  { name: 'A–Z jump bar + cards', desc: 'Alphabet bar to jump; states as small cards grouped by letter.', Component: S4 },
  { name: 'Search + filter', desc: 'Photo band with live search and an "only states with events" filter.', Component: S5 },
  { name: 'Activity chart', desc: 'Dark data view: bar chart of the most active states beside the full list.', Component: S6 },
  { name: 'Region accordion', desc: 'Four photo-headed region panels that open to show their states.', Component: S7 },
]
