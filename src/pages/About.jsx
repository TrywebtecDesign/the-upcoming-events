import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { px, IMG, ABOUT_IMAGE, CONTACT_IMAGE } from '../data/images'
import { useSeo } from '../lib/seo'

const VALUES = [
  { title: 'Innovation', image: IMG.team, text: 'We keep looking for better ways to help you find what’s happening, and to help organizers be found.' },
  { title: 'Transparency', image: IMG.friendsMap, text: 'Clear pricing, no hidden fees, and an honest list of what members get.' },
  { title: 'Accessibility', image: IMG.picnic, text: 'Everyone should know what’s on in their community. Listing is free, membership costs less than a movie ticket.' },
]

export default function About() {
  useSeo({
    title: 'About us',
    description: 'The Upcoming Events brings every event in your city into one place, from concerts and festivals to pop-ups, open houses and family days.',
    path: '/about',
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
          <img className="rounded-img" src={px(CONTACT_IMAGE, 900)} alt="Friends enjoying an outdoor event" loading="lazy" />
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
                <img src={px(v.image, 400)} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "Join the Movement" content from /about-3, kept as a community section (blueprint §13, to confirm). */}
      <section className="section">
        <div className="container community">
          <div>
            <span className="eyebrow">Join the movement</span>
            <h2>Celebrating local heroes</h2>
            <p>
              Our 1st annual <strong>Slice of Excellence</strong> Teacher Appreciation Award recognizes local teachers who go
              above and beyond, and highlights community events that bring students together. Every contribution helps
              sponsor a pizza party for the winning class.
            </p>
            <p className="muted">One slice, one smile, one event at a time.</p>
          </div>
          <div className="community-cta">
            <Link to="/contact-us" className="btn btn-primary">Nominate a teacher</Link>
            <Link to="/membership" className="btn btn-outline">Become a member</Link>
          </div>
        </div>
      </section>
    </>
  )
}
