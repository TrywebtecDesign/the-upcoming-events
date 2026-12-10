import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { px, IMG, ABOUT_IMAGE, MISSION_IMAGE } from '../data/images'
import { useSeo, webPage, breadcrumbs } from '../lib/seo'
import { FaArrowRight } from 'react-icons/fa6'

const VALUES = [
  { title: 'Innovation', image: IMG.team, alt: 'Team working together on new ideas', text: 'We keep looking for better ways to help you find what’s happening, and to help organizers be found.' },
  { title: 'Transparency', image: IMG.friendsMap, alt: 'Friends planning a day out together', text: 'Clear pricing, no hidden fees, and an honest list of what members get.' },
  { title: 'Accessibility', image: IMG.picnic, alt: 'Neighbors enjoying a community picnic', text: 'Everyone should know what’s on in their community. Listing is free, membership costs less than a movie ticket.' },
]

export default function About() {
  const desc = 'The Upcoming Events is a local events website that brings every concert, festival, pop-up, open house, market and family day in your city into one place.'
  useSeo({
    title: 'About Us – Every Local Event in One Place',
    description: desc,
    keywords: 'local events website, about The Upcoming Events',
    path: '/about',
    image: ABOUT_IMAGE,
    jsonLd: [webPage('AboutPage', { name: 'About The Upcoming Events', path: '/about', description: desc }), breadcrumbs([['About', '/about']])],
  })

  return (
    <>
      <PageHero eyebrow="About us" title="Great events happen every day. Don&rsquo;t be the last to know." image={ABOUT_IMAGE}>
        <p className="hero-sub">
          We bring every concert, pop-up, open house, market and family day in your city into one place, so you never
          miss what&rsquo;s happening near you.
        </p>
        <div className="hero-ctas">
          <Link to="/states" className="btn btn-primary btn-lg">Explore events</Link>
          <Link to="/membership" className="btn btn-ghost-light btn-lg">How membership works</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Our mission</span>
            <h2>Showcase every event across America</h2>
            <p className="lead">
              We started The Upcoming Events because finding something to do had become a chore: too many sites to check,
              and social feeds that decide what you see.
            </p>
            <p>
              So we put it all in one place. Pick your state and city, and see what&rsquo;s on. Not only concerts and
              festivals, but the pop-ups, open houses, flea markets, workshops and family days that rarely reach a
              ticketing site. If it has a location, a date and a time, we want it listed.
            </p>
            <p>
              Organizers list for free. Members pay $19.99 a year to see everything, in every city we cover.
            </p>
          </div>
          <img className="rounded-img" src={px(MISSION_IMAGE, 900)} alt="Dancers performing at a community street festival" loading="lazy" decoding="async" width="900" height="600" />
        </div>
      </section>

      {/* What we stand for: editorial rows (concept 1) */}
      <section className="section">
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
                <img src={px(v.image, 400)} alt={v.alt} loading="lazy" decoding="async" width="400" height="300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "Join the Movement" content from /about-3 as a boxed CTA (concept 3). */}
      <section className="section section-tight-top">
        <div className="container">
          <div className="b3">
            <svg className="b3-wave" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <path key={i} d={`M0 ${200 + i * 12} C 300 ${120 + i * 14}, 600 ${280 + i * 8}, 1200 ${150 + i * 14}`} fill="none" stroke="#fe3231" strokeOpacity={0.12 + i * 0.02} />
              ))}
            </svg>
            <div className="b3-avatars" aria-hidden="true">
              {[IMG.teacher, IMG.teacher2, IMG.teacher3, IMG.handsUp].map((id) => <img key={id} src={px(id, 160)} alt="" loading="lazy" decoding="async" width="160" height="160" />)}
              <span>+</span>
            </div>
            <span className="eyebrow">Join the movement</span>
            <h2 className="b3-title">Celebrating local heroes</h2>
            <p>
              Nominate a teacher for our 1st annual <strong>Slice of Excellence</strong> award and help us throw their class a
              pizza party. One slice, one smile, one event at a time.
            </p>
            <div className="b-btns">
              <Link to="/contact-us" className="btn btn-lg btn-light">Nominate a teacher <FaArrowRight /></Link>
              <Link to="/membership" className="btn btn-lg btn-ghost-light">Become a member</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
