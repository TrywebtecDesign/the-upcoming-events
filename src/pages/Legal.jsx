import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useSeo, webPage } from '../lib/seo'
import { LEGAL_IMAGE } from '../data/images'
import { IconMail, IconArrow } from '../components/Icons'

// DRAFT placeholders. Final wording must come from the client's legal counsel.
const UPDATED = 'December 10, 2026'

const DOCS = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    intro: 'What we collect when you use The Upcoming Events, why we collect it, and the choices you have.',
    summary: [
      'We never sell your personal information.',
      'Organizer phone numbers and emails are never shown publicly.',
      'Card payments are handled by Authorize.net; we never see or store card numbers.',
    ],
    sections: [
      ['Who we are', 'The Upcoming Events is an events-discovery website for the United States. In this policy, "we", "us" and "our" mean The Upcoming Events.'],
      ['What we collect', 'Your name and email when you create an account or join our mailing list; your favourite event categories; the city pages you visit; and, for organizers, the contact details and event information you submit.'],
      ['How we use it', 'To run your account, show you relevant events, send the emails you asked for, review and publish organizer listings, and improve the site. We use analytics to understand which pages and features people use.'],
      ['Payments', 'Membership payments are processed by Authorize.net. We receive confirmation that a payment succeeded and when your membership renews, but never your full card number.'],
      ['Sharing', 'We share information only with service providers who help us run the site (hosting, payments, email), when the law requires it, or with your permission. We do not sell personal information.'],
      ['Cookies', 'We use essential cookies to keep you logged in and, with your consent, analytics cookies to measure how the site is used.'],
      ['Your choices', 'You can update your details, change your favourite categories, unsubscribe from emails or ask us to delete your account at any time by contacting us.'],
      ['Data retention', 'We keep account information while your account is open and for a limited period afterwards for legal and accounting reasons.'],
      ['Children', 'The site is intended for adults 18 and over. We do not knowingly collect information from children.'],
      ['Where we operate', 'The Upcoming Events lists events in the United States only and stores data with U.S.-based providers.'],
    ],
  },
  terms: {
    title: 'Terms of Use',
    path: '/terms-of-use',
    intro: 'The rules for using The Upcoming Events as a visitor, member or organizer.',
    summary: [
      'Membership is $19.99 a year and renews until you cancel.',
      'Listing an event is free; our team reviews every event first.',
      'Events are run by their organizers, not by us.',
    ],
    sections: [
      ['Using the site', 'By using The Upcoming Events you agree to these terms. You must be 18 or older to create an account.'],
      ['Your account', 'Keep your login details safe and tell us if you think someone else has used your account. You are responsible for activity on it.'],
      ['Membership and billing', 'Full access costs $19.99 per year, charged through Authorize.net. It renews automatically each year until you cancel.'],
      ['Cancelling', 'You can cancel anytime from your account. You keep access until the end of the year you paid for. Payments are not refunded for partial years unless the law requires it.'],
      ['Organizer listings', 'Listing an event is free. You confirm the event is real, takes place in the United States, and that you have the right to share its details and images. We may edit, decline or remove any listing.'],
      ['Acceptable use', 'Do not copy event lists in bulk, post misleading or unlawful events, or try to access parts of the site you are not allowed to.'],
      ['Third-party events', 'Events are organized by third parties. We are not responsible for changes, cancellations, ticket sales or what happens at an event. Check details with the organizer.'],
      ['Liability', 'The site is provided "as is". To the extent the law allows, we are not liable for indirect losses arising from your use of the site or attendance at events.'],
      ['Changes to these terms', 'We may update these terms. If the changes are significant we will tell members by email before they take effect.'],
    ],
  },
}

const anchor = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export default function Legal({ doc }) {
  const d = DOCS[doc]
  const other = DOCS[doc === 'privacy' ? 'terms' : 'privacy']
  useSeo({
    title: d.title,
    description: d.intro,
    keywords: `The Upcoming Events ${d.title.toLowerCase()}`,
    path: d.path,
    image: LEGAL_IMAGE,
    jsonLd: webPage('WebPage', { name: d.title, path: d.path, description: d.intro }),
  })

  return (
    <>
      <PageHero eyebrow="Legal" title={d.title} image={LEGAL_IMAGE}>
        <p className="hero-sub">{d.intro}</p>
        <p className="legal-updated">Last updated {UPDATED}</p>
      </PageHero>

      <section className="section">
        <div className="container legal-layout">
          <aside className="legal-toc" aria-label="On this page">
            <span className="legal-toc-title">On this page</span>
            <ol>
              {d.sections.map(([h], i) => (
                <li key={h}>
                  <a href={`#${anchor(h)}`}><span>{String(i + 1).padStart(2, '0')}</span>{h}</a>
                </li>
              ))}
            </ol>
          </aside>

          <article className="legal-body">
            <p className="draft-note">Draft for review. Final text to be provided by the client&rsquo;s legal advisor.</p>

            <div className="legal-summary">
              <h2 className="h4">The short version</h2>
              <ul>
                {d.summary.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>

            {d.sections.map(([h, p], i) => (
              <section key={h} id={anchor(h)} className="legal-section">
                <span className="legal-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="h4">{h}</h2>
                  <p>{p}</p>
                </div>
              </section>
            ))}

            <div className="legal-contact">
              <IconMail />
              <div>
                <h2 className="h4">Questions about this {doc === 'privacy' ? 'policy' : 'page'}?</h2>
                <p>Send us a message and we&rsquo;ll reply within one business day.</p>
              </div>
              <Link to="/contact-us" className="btn btn-primary">Contact us</Link>
            </div>

            <Link to={other.path} className="legal-next">
              <span className="muted small">Also read</span>
              <strong>{other.title}</strong>
              <IconArrow />
            </Link>
          </article>
        </div>
      </section>
    </>
  )
}
