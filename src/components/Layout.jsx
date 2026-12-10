import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { IconMenu, IconClose, IconPlus } from './Icons'
import { useAuth } from '../lib/store'
import { STATES } from '../data/places'
import { useReveal } from '../lib/reveal'

const NAV = [
  { to: '/states', label: 'Explore Events' },
  { to: '/membership', label: 'Membership' },
  { to: '/about', label: 'About' },
  { to: '/contact-us', label: 'Contact' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const { user } = useAuth()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Logo />
        <nav
          className={`main-nav ${open ? 'is-open' : ''}`}
          aria-label="Main"
          onClick={(e) => e.target.closest('a') && setOpen(false)}
        >
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className="nav-link">
              {n.label}
            </NavLink>
          ))}
          <NavLink to="/event-submission" className="nav-link nav-add">
            <IconPlus width={16} height={16} /> Add Your Event
          </NavLink>
          <div className="nav-auth">
            {user ? (
              <Link to="/account" className="btn btn-dark btn-sm">My account</Link>
            ) : (
              <>
                <Link to="/login" className="nav-link">Log in</Link>
                <Link to="/signup" className="btn btn-primary btn-sm">Sign up</Link>
              </>
            )}
          </div>
        </nav>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
    </header>
  )
}

function Footer() {
  const popular = ['california', 'florida', 'texas', 'new-york', 'nevada', 'oregon']
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo className="logo-footer" />
          <p>Every event in your city, in one place. Concerts and festivals, plus the pop-ups, open houses, markets and family days you won&rsquo;t find anywhere else.</p>
          <div className="socials">
            <a href="https://www.facebook.com/" aria-label="Facebook">Facebook</a>
            <a href="https://www.instagram.com/" aria-label="Instagram">Instagram</a>
            <a href="https://www.tiktok.com/" aria-label="TikTok">TikTok</a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/states">All states</Link>
          {popular.map((s) => (
            <Link key={s} to={`/states-1/${s}`}>{STATES.find((x) => x.slug === s).name}</Link>
          ))}
        </div>
        <div>
          <h4>Members</h4>
          <Link to="/membership">Membership</Link>
          <Link to="/signup">Sign up</Link>
          <Link to="/login">Log in</Link>
          <Link to="/account">My account</Link>
        </div>
        <div>
          <h4>Organizers</h4>
          <Link to="/event-submission">Add your event (free)</Link>
          <Link to="/organizer">My events</Link>
          <h4 className="mt">Company</h4>
          <Link to="/about">About</Link>
          <Link to="/contact-us">Contact</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span suppressHydrationWarning>&copy; {new Date().getFullYear()} The Upcoming Events. Events in the United States only.</span>
        <span>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-of-use">Terms of Use</Link>
        </span>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  useReveal(pathname)
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
