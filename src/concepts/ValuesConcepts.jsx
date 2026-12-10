import { useState } from 'react'
import { px, IMG } from '../data/images'
import { IconSparkle, IconGlobe, IconHeart } from '../components/Icons'

const VALUES = [
  {
    icon: IconSparkle,
    title: 'Innovation',
    short: 'Better ways to find what’s on',
    text: 'We keep looking for better ways to help you find what’s happening, and to help organizers be found.',
    image: IMG.team,
  },
  {
    icon: IconGlobe,
    title: 'Transparency',
    short: 'Clear pricing, honest lists',
    text: 'Clear pricing, no hidden fees, and an honest list of what members get.',
    image: IMG.friendsMap,
  },
  {
    icon: IconHeart,
    title: 'Accessibility',
    short: 'Everyone should know what’s on',
    text: 'Everyone should know what’s on in their community. Listing is free, membership costs less than a movie ticket.',
    image: IMG.picnic,
  },
]

// 1 — Editorial numbered rows
function V1() {
  return (
    <section className="cv-section">
      <div className="container">
        <div className="v1-head">
          <span className="eyebrow">What we stand for</span>
          <h2>Three things we won&rsquo;t compromise on</h2>
        </div>
        <div className="v1-rows">
          {VALUES.map((v, i) => (
            <div key={v.title} className="v1-row">
              <span className="v1-n">0{i + 1}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
              <img src={px(v.image, 400)} alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 2 — Photo cards
function V2() {
  return (
    <section className="cv-section section-soft">
      <div className="container">
        <div className="section-head center-head">
          <span className="eyebrow">What we stand for</span>
          <h2>Our values</h2>
        </div>
        <div className="v2-grid">
          {VALUES.map((v) => (
            <article key={v.title} className="v2-card">
              <div className="v2-img"><img src={px(v.image, 700)} alt="" /></div>
              <span className="v2-icon"><v.icon /></span>
              <div className="v2-body">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// 3 — Dark columns
function V3() {
  return (
    <section className="cv-section cv-dark">
      <div className="container">
        <div className="section-head center-head">
          <span className="eyebrow">What we stand for</span>
          <h2 className="cv-white">Built on three values</h2>
        </div>
        <div className="v3-cols">
          {VALUES.map((v, i) => (
            <div key={v.title} className="v3-col">
              <span className="v3-ghost">0{i + 1}</span>
              <span className="v3-icon"><v.icon /></span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 4 — Image + stacked values
function V4() {
  return (
    <section className="cv-section">
      <div className="container v4">
        <div className="v4-media">
          <img src={px(IMG.smiling, 1000)} alt="" />
          <div className="v4-caption">
            <span className="eyebrow eyebrow-light">Our promise</span>
            <p>Every event in your city, presented honestly and open to everyone.</p>
          </div>
        </div>
        <div>
          <span className="eyebrow">What we stand for</span>
          <h2>The values behind every listing</h2>
          <div className="v4-list">
            {VALUES.map((v) => (
              <div key={v.title} className="v4-item">
                <v.icon />
                <div><h3>{v.title}</h3><p>{v.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// 5 — Interactive tabs
function V5() {
  const [i, setI] = useState(0)
  const v = VALUES[i]
  return (
    <section className="cv-section section-soft">
      <div className="container v5">
        <div>
          <span className="eyebrow">What we stand for</span>
          <h2>Our values</h2>
          <div className="v5-tabs" role="tablist">
            {VALUES.map((x, n) => (
              <button key={x.title} role="tab" aria-selected={n === i} className={n === i ? 'on' : ''} onClick={() => setI(n)}>
                <x.icon />
                <span><strong>{x.title}</strong><small>{x.short}</small></span>
              </button>
            ))}
          </div>
        </div>
        <div className="v5-panel" role="tabpanel">
          <img key={v.image} src={px(v.image, 1000)} alt="" />
          <div className="v5-panel-text">
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// 6 — Staggered colour cards
function V6() {
  return (
    <section className="cv-section">
      <div className="container">
        <div className="v6-head">
          <span className="eyebrow">What we stand for</span>
          <h2>Three values, one goal: you never miss out</h2>
        </div>
        <div className="v6-cards">
          {VALUES.map((v, n) => (
            <div key={v.title} className={`v6-card v6-c${n}`}>
              <v.icon width={40} height={40} />
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 7 — Manifesto
function V7() {
  return (
    <section className="cv-section v7">
      <div className="container">
        <span className="eyebrow">What we stand for</span>
        <p className="v7-statement">
          We&rsquo;re building the easiest way to find what&rsquo;s on in your city, with{' '}
          <mark>innovation</mark> in how you discover it, <mark>transparency</mark> in what you pay, and{' '}
          <mark>accessibility</mark> for everyone who wants in.
        </p>
        <div className="v7-cols">
          {VALUES.map((v) => (
            <div key={v.title}>
              <h3><v.icon width={20} height={20} /> {v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export const VALUES_CONCEPTS = [
  { name: 'Editorial rows', desc: 'Large numbered rows with a photo on each line.', Component: V1 },
  { name: 'Photo cards', desc: 'Three cards with a photo, overlapping icon badge and text.', Component: V2 },
  { name: 'Dark columns', desc: 'Dark section, red icons, ghost numbers, column dividers.', Component: V3 },
  { name: 'Photo + stacked values', desc: 'Large photo with promise caption beside a stacked list.', Component: V4 },
  { name: 'Interactive tabs', desc: 'Click a value to change the photo and description.', Component: V5 },
  { name: 'Colour block cards', desc: 'Red, black and white cards set at staggered heights.', Component: V6 },
  { name: 'Manifesto', desc: 'One big statement with the values highlighted, details below.', Component: V7 },
]
