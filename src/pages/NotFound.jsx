import { Link } from 'react-router-dom'
import LocationPicker from '../components/LocationPicker'
import { useSeo } from '../lib/seo'

export default function NotFound() {
  useSeo({ title: 'Page not found', noindex: true })
  return (
    <section className="section">
      <div className="container narrow center">
        <span className="eyebrow">404</span>
        <h1 className="h2">We couldn&rsquo;t find that page</h1>
        <p>It may have moved. Pick a city to see what&rsquo;s on, or head back home.</p>
        <LocationPicker compact />
        <p><Link to="/" className="text-link">Back to the homepage</Link></p>
      </div>
    </section>
  )
}
