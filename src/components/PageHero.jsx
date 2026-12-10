import { px } from '../data/images'

export default function PageHero({ eyebrow, title, children, image, small = false }) {
  return (
    <section className={`page-hero ${small ? 'page-hero-sm' : ''}`} style={image ? { backgroundImage: `url(${px(image, 1600)})` } : undefined}>
      <div className="page-hero-overlay" />
      <div className="container page-hero-inner">
        {eyebrow && <span className="eyebrow eyebrow-light">{eyebrow}</span>}
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  )
}
