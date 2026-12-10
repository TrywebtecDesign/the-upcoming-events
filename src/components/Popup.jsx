import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { markPopupSeen, popupSeen, saveLead, useAuth } from '../lib/store'
import { IconClose, IconCheck } from './Icons'
import { px, MEMBERSHIP_IMAGE } from '../data/images'

const PopupContext = createContext({ trigger: () => {} })
export const usePopup = () => useContext(PopupContext)

const SCROLL_PAGES = [/^\/$/, /^\/cities\//, /^\/states/]

// First-visit sign-up pop-up: shown once, after the visitor has scrolled through
// some events or clicked a featured event, never on page load (blueprint §5, §11).
export function PopupProvider({ children }) {
  const [open, setOpen] = useState(false)
  const [force, setForce] = useState(false)
  const { user } = useAuth()
  const { pathname } = useLocation()

  const trigger = useCallback(
    (always = false) => {
      if (user?.member) return
      if (!always && popupSeen()) return
      setForce(always)
      setOpen(true)
      markPopupSeen()
    },
    [user],
  )

  useEffect(() => {
    if (popupSeen() || user || !SCROLL_PAGES.some((r) => r.test(pathname))) return
    const onScroll = () => {
      const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)
      if (pct > 0.45) trigger()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname, user, trigger])

  return (
    <PopupContext.Provider value={{ trigger }}>
      {children}
      {open && <SignupPopup onClose={() => setOpen(false)} lockedClick={force} />}
    </PopupContext.Provider>
  )
}

function SignupPopup({ onClose, lockedClick }) {
  const { user } = useAuth()
  const [mode, setMode] = useState('main')
  const [form, setForm] = useState({ name: '', email: '' })

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const submit = (e) => {
    e.preventDefault()
    saveLead({ ...form, source: 'popup' })
    setMode('done')
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <IconClose />
        </button>
        <div className="modal-media" style={{ backgroundImage: `url(${px(MEMBERSHIP_IMAGE, 700)})` }} />
        <div className="modal-body">
          {mode === 'main' && (
            <>
              <span className="eyebrow">{lockedClick ? 'Members only' : 'Don’t miss a thing'}</span>
              <h2 id="popup-title">
                {lockedClick ? 'See the full details, and every other event in town' : 'Every event in your city, in one place'}
              </h2>
              <ul className="checklist">
                <li><IconCheck /> Full event lists in every city we cover</li>
                <li><IconCheck /> Filter by date and category</li>
                <li><IconCheck /> Your favourite categories first</li>
              </ul>
              <p className="price-line"><strong>$19.99/year</strong> · Cancel anytime</p>
              <Link to={user ? '/membership' : '/signup'} className="btn btn-primary btn-block" onClick={onClose}>
                {user ? 'Unlock full access' : 'Sign up'}
              </Link>
              {!user && (
                <p className="modal-foot">
                  Already a member? <Link to="/login" onClick={onClose}>Log in</Link>
                  <span className="dot">·</span>
                  <button className="link-btn" onClick={() => setMode('loop')}>Just keep me in the loop</button>
                </p>
              )}
            </>
          )}
          {mode === 'loop' && (
            <form onSubmit={submit} className="stack">
              <span className="eyebrow">Stay in the loop</span>
              <h2 id="popup-title">Get the best events in your inbox</h2>
              <label className="field">
                <span>First name</span>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="field">
                <span>Email</span>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
              <button className="btn btn-primary btn-block">Keep me posted</button>
              <button type="button" className="link-btn" onClick={() => setMode('main')}>Back</button>
            </form>
          )}
          {mode === 'done' && (
            <div className="stack">
              <span className="eyebrow">You&rsquo;re on the list</span>
              <h2 id="popup-title">Thanks, {form.name}!</h2>
              <p>We&rsquo;ll send the best events your way. Want everything now? Members see every event in every city.</p>
              <Link to="/membership" className="btn btn-primary btn-block" onClick={onClose}>See membership</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
