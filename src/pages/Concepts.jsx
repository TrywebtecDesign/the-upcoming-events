import { Link, useParams } from 'react-router-dom'
import { useSeo } from '../lib/seo'
import { MEMBERS_CONCEPTS } from '../concepts/MembersConcepts'
import { VALUES_CONCEPTS } from '../concepts/ValuesConcepts'
import { JOIN_CONCEPTS } from '../concepts/JoinConcepts'
import { TIMELINE_CONCEPTS } from '../concepts/TimelineConcepts'
import { PLAN_CONCEPTS } from '../concepts/PlanConcepts'
import { FAQ_CONCEPTS } from '../concepts/FaqConcepts'
import { STATES_CONCEPTS } from '../concepts/StatesConcepts'
import { CONTACT_CONCEPTS } from '../concepts/ContactConcepts'
import NotFound from './NotFound'
import '../concepts/concepts.css'

// Internal review pages: design options for the client to choose from. Not linked
// from the site navigation and marked noindex.
const SETS = {
  'what-members-get': { title: 'What members get', where: 'Homepage, section 4', items: MEMBERS_CONCEPTS },
  'free-vs-member': { title: 'Free vs member + price', where: 'Membership page, first section', items: PLAN_CONCEPTS },
  'how-it-works': { title: 'How it works', where: 'Membership page, timeline', items: TIMELINE_CONCEPTS },
  contact: { title: 'Contact form', where: 'Contact page', items: CONTACT_CONCEPTS },
  'browse-states': { title: 'Browse all states', where: 'Explore Events page (/states)', items: STATES_CONCEPTS },
  questions: { title: 'Questions', where: 'Membership page, FAQ', items: FAQ_CONCEPTS },
  'what-we-stand-for': { title: 'What we stand for', where: 'About page, values section', items: VALUES_CONCEPTS },
  'join-the-movement': { title: 'Join the movement', where: 'About page, community CTA', items: JOIN_CONCEPTS },
}

export function ConceptsIndex() {
  useSeo({ title: 'Design concepts', noindex: true })
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Design review</span>
        <h1 className="h2">Section concepts</h1>
        <p className="lead">Seven design options for each section. Pick one per section (or mix ideas) and it goes into the site.</p>
        <div className="cv-index">
          {Object.entries(SETS).map(([slug, s]) => (
            <Link key={slug} to={`/concepts/${slug}`} className="cv-index-card">
              <span className="eyebrow">{s.where}</span>
              <h2 className="h3">{s.title}</h2>
              <span className="text-link">See 7 concepts &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ConceptSet() {
  const { set } = useParams()
  const s = SETS[set]
  useSeo({ title: s ? `Concepts – ${s.title}` : 'Concepts', noindex: true })
  if (!s) return <NotFound />

  return (
    <>
      <div className="cv-head">
        <div className="container">
          <Link to="/concepts" className="cv-back">&larr; All concept sets</Link>
          <h1 className="h2">&ldquo;{s.title}&rdquo; &ndash; 7 concepts</h1>
          <p>{s.where}. Each concept below is a full-width section exactly as it would appear on the site.</p>
          <nav className="cv-jump" aria-label="Jump to concept">
            {s.items.map((c, i) => (
              <a key={c.name} href={`#concept-${i + 1}`}>{i + 1}. {c.name}</a>
            ))}
          </nav>
        </div>
      </div>
      {s.items.map((c, i) => (
        <div key={c.name} id={`concept-${i + 1}`} className="cv-frame">
          <div className="cv-label">
            <div className="container cv-label-inner">
              <span className="cv-num">Concept {i + 1}</span>
              <strong>{c.name}</strong>
              <span className="cv-desc">{c.desc}</span>
            </div>
          </div>
          <c.Component />
        </div>
      ))}
    </>
  )
}
