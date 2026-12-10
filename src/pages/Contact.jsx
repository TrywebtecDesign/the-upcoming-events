import PageHero from '../components/PageHero'
import { ContactForm, InfoList } from '../components/ContactForm'
import { useSeo, webPage, breadcrumbs } from '../lib/seo'
import { px, CONTACT_IMAGE, CONTACT_PANEL_IMAGE } from '../data/images'

export default function Contact() {
  const desc = 'Contact The Upcoming Events about membership, listing an event or adding your city. Send us a message and we reply within one business day.'
  useSeo({
    title: 'Contact Us',
    description: desc,
    keywords: 'contact The Upcoming Events',
    path: '/contact-us',
    image: CONTACT_IMAGE,
    jsonLd: [webPage('ContactPage', { name: 'Contact The Upcoming Events', path: '/contact-us', description: desc }), breadcrumbs([['Contact', '/contact-us']])],
  })

  return (
    <>
      <PageHero eyebrow="Contact" title="We&rsquo;d love to hear from you" image={CONTACT_IMAGE}>
        <p className="hero-sub">Questions about membership, an event you listed, or a city you want us to cover.</p>
      </PageHero>

      {/* Photo panel + form card (concept 1) */}
      <section className="section section-soft">
        <div className="container">
          <div className="c1">
            <div className="c1-photo" style={{ backgroundImage: `url(${px(CONTACT_PANEL_IMAGE, 1000)})` }}>
              <div className="c1-shade" />
              <div className="c1-inner">
                <span className="eyebrow eyebrow-light">How we can help</span>
                <h2>Talk to a real person</h2>
                <InfoList light />
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
