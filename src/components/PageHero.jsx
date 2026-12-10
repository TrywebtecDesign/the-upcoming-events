import { rbg } from '../data/images'

export default function PageHero({ eyebrow, title, children, image, small = false }) {
  return (
    <section className={`page-hero rbg ${small ? 'page-hero-sm' : ''}`} style={image ? rbg(image) : undefined}>
      <div className="page-hero-overlay" />
      <div className="container page-hero-inner">
        {eyebrow && <span className="eyebrow eyebrow-light">{eyebrow}</span>}
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  )
}
