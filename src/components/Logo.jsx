import { Link } from 'react-router-dom'

// Client logo, hotlinked from the current Wix site for the review.
// Replace with the vector file (SVG) the client sends, saved in /public.
const LOGO_URL =
  'https://static.wixstatic.com/media/1bef45_2396a6243bab445281873002ff47354a~mv2.png/v1/crop/x_67,y_119,w_381,h_278/fill/w_290,h_212,al_c,q_90,enc_auto/logo.png'

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`logo ${className}`} aria-label="The Upcoming Events, home">
      <img src={LOGO_URL} alt="The Upcoming Events" width="145" height="106" />
    </Link>
  )
}
