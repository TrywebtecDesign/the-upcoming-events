import { useSeo } from '../lib/seo'

// DRAFT placeholders. Final wording must come from the client's legal counsel.
const DOCS = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['What we collect', 'Your name and email when you create an account or join our mailing list, your favourite categories, and, for organizers, the contact details you give us with your events. Payments are processed by Authorize.net; we do not store card numbers.'],
      ['How we use it', 'To run your account, show you relevant events, send the emails you asked for, and contact organizers about their listings. Organizer phone numbers and emails are never shown publicly.'],
      ['Your choices', 'You can update your details or unsubscribe at any time, and ask us to delete your account by contacting us.'],
      ['Where we operate', 'The Upcoming Events lists events in the United States only.'],
    ],
  },
  terms: {
    title: 'Terms of Use',
    sections: [
      ['Membership', 'Full access costs $19.99 per year and renews yearly until cancelled. You can cancel anytime from your account and keep access until the end of the paid period.'],
      ['Event listings', 'Listing an event is free. Organizers are responsible for the accuracy of their listings. We review events before publishing and may decline or remove any listing.'],
      ['Events are run by others', 'We list events organized by third parties and are not responsible for changes, cancellations or what happens at an event.'],
      ['United States only', 'We currently accept and show events in the United States only.'],
    ],
  },
}

export default function Legal({ doc }) {
  const d = DOCS[doc]
  useSeo({ title: d.title, path: doc === 'privacy' ? '/privacy-policy' : '/terms-of-use' })
  return (
    <section className="section">
      <div className="container narrow legal">
        <span className="eyebrow">Legal</span>
        <h1 className="h2">{d.title}</h1>
        <p className="draft-note">Draft for review. Final text to be provided by the client&rsquo;s legal advisor.</p>
        {d.sections.map(([h, p]) => (
          <div key={h}>
            <h2 className="h4">{h}</h2>
            <p>{p}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
