import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Logo from '../components/Logo'
import { useAuth } from '../lib/store'
import { useSeo } from '../lib/seo'
import { px, LOGIN_IMAGE, SIGNUP_IMAGE, ORGANIZER_SIGNUP_IMAGE } from '../data/images'
import { IconCheck } from '../components/Icons'

function AuthShell({ image, children, aside }) {
  return (
    <section className="auth">
      <div className="auth-media" style={{ backgroundImage: `url(${px(image, 1200)})` }}>
        <div className="page-hero-overlay" />
        <div className="auth-aside">{aside}</div>
      </div>
      <div className="auth-panel">
        <div className="auth-box">
          <Logo className="auth-logo" />
          {children}
        </div>
      </div>
    </section>
  )
}

export function Login() {
  const { logIn } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  useSeo({ title: 'Log in', path: '/login', noindex: true })

  const submit = (e) => {
    e.preventDefault()
    const r = logIn(form)
    if (r.error) return setError(r.error)
    navigate(params.get('next') ? `/${params.get('next')}` : '/account')
  }

  return (
    <AuthShell
      image={LOGIN_IMAGE}
      aside={<><h2>Welcome back</h2><p>Every event in your city is waiting.</p></>}
    >
      <h1 className="h2">Log in</h1>
      <p className="muted">New here? <Link to="/signup">Create a free account</Link></p>
      <form onSubmit={submit} className="stack">
        {error && <p className="form-error" role="alert">{error}</p>}
        <label className="field">
          <span>Email</span>
          <input type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="field">
          <span>Password</span>
          <input type="password" autoComplete="current-password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <Link to="/contact-us" className="small">Forgot password?</Link>
        <button className="btn btn-primary btn-block btn-lg">Log in</button>
      </form>
    </AuthShell>
  )
}

export function Signup() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [role, setRole] = useState(params.get('as') === 'organizer' ? 'organizer' : 'member')
  const [form, setForm] = useState({ name: '', email: '', password: '', org: '', phone: '' })
  const [error, setError] = useState('')
  useSeo({ title: 'Sign up', path: '/signup', noindex: true })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const r = signUp({
      name: form.name,
      email: form.email,
      organizer: role === 'organizer' ? { org: form.org, phone: form.phone, email: form.email, name: form.name } : null,
    })
    if (r.error) return setError(r.error)
    navigate(role === 'organizer' ? '/event-submission' : params.get('next') === 'membership' ? '/membership#join' : '/membership')
  }

  return (
    <AuthShell
      image={role === 'organizer' ? ORGANIZER_SIGNUP_IMAGE : SIGNUP_IMAGE}
      aside={
        role === 'organizer' ? (
          <><h2>List your events for free</h2><p>Save your details once and add events in minutes.</p></>
        ) : (
          <>
            <h2>Your city, all in one place</h2>
            <ul className="checklist light">
              <li><IconCheck /> Free account in under a minute</li>
              <li><IconCheck /> Unlock every event for $19.99/year</li>
              <li><IconCheck /> Cancel anytime</li>
            </ul>
          </>
        )
      }
    >
      <h1 className="h2">Create your free account</h1>
      <p className="muted">Already have one? <Link to="/login">Log in</Link></p>
      <div className="segmented" role="radiogroup" aria-label="Account type">
        <button type="button" role="radio" aria-checked={role === 'member'} className={role === 'member' ? 'is-active' : ''} onClick={() => setRole('member')}>
          I want to find events
        </button>
        <button type="button" role="radio" aria-checked={role === 'organizer'} className={role === 'organizer' ? 'is-active' : ''} onClick={() => setRole('organizer')}>
          I want to list events
        </button>
      </div>
      <form onSubmit={submit} className="stack">
        {error && <p className="form-error" role="alert">{error}</p>}
        <label className="field">
          <span>Full name</span>
          <input autoComplete="name" required value={form.name} onChange={set('name')} />
        </label>
        {role === 'organizer' && (
          <>
            <label className="field">
              <span>Organization or venue <em>(optional)</em></span>
              <input autoComplete="organization" value={form.org} onChange={set('org')} />
            </label>
            <label className="field">
              <span>Phone <em>(never shown publicly)</em></span>
              <input type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />
            </label>
          </>
        )}
        <label className="field">
          <span>Email</span>
          <input type="email" autoComplete="email" required value={form.email} onChange={set('email')} />
        </label>
        <label className="field">
          <span>Password</span>
          <input type="password" autoComplete="new-password" minLength={8} required value={form.password} onChange={set('password')} />
        </label>
        <button className="btn btn-primary btn-block btn-lg">
          {role === 'organizer' ? 'Create organizer account' : 'Create free account'}
        </button>
        <p className="small muted">
          By signing up you agree to our <Link to="/terms-of-use">Terms of Use</Link> and <Link to="/privacy-policy">Privacy Policy</Link>.
        </p>
      </form>
    </AuthShell>
  )
}
