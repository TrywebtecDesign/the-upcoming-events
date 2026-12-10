import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../lib/store'
import { useSeo } from '../lib/seo'
import { CATEGORIES } from '../data/categories'
import { IconCheck, IconHeart } from '../components/Icons'

const MAX_PICKS = 3

export default function Account() {
  const { user, update, logOut } = useAuth()
  const [params] = useSearchParams()
  useSeo({ title: 'My account', noindex: true })

  if (!user) return <Navigate to="/login?next=account" replace />

  const toggle = (c) => {
    const has = user.favorites.includes(c)
    if (!has && user.favorites.length >= MAX_PICKS) return
    update({ favorites: has ? user.favorites.filter((x) => x !== c) : [...user.favorites, c] })
  }

  const renews = user.memberSince
    ? new Date(new Date(user.memberSince).setFullYear(new Date(user.memberSince).getFullYear() + 1)).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : null

  return (
    <section className="section">
      <div className="container">
        {params.get('welcome') && (
          <div className="banner-ok" role="status">
            <IconCheck /> Welcome to full access, {user.name.split(' ')[0]}! Pick your favourite categories below, then go explore.
          </div>
        )}
        <div className="account-head">
          <div>
            <span className="eyebrow">My account</span>
            <h1 className="h2">Hi, {user.name.split(' ')[0]}</h1>
          </div>
          <button className="btn btn-outline btn-sm" onClick={logOut}>Log out</button>
        </div>

        <div className="account-grid">
          <div className="aside-card">
            <h2 className="h4">Membership</h2>
            {user.member ? (
              <>
                <p className="status-ok"><IconCheck /> Full access</p>
                <p className="muted">$19.99/year · renews {renews}</p>
                <Link to="/states" className="btn btn-primary btn-block">Explore events</Link>
                <button className="link-btn small" onClick={() => update({ member: false, memberSince: null })}>Cancel membership</button>
              </>
            ) : (
              <>
                <p>Free account. You see 5 featured events per city.</p>
                <Link to="/membership#join" className="btn btn-primary btn-block">Unlock full access, $19.99/year</Link>
              </>
            )}
          </div>

          <div className="aside-card">
            <h2 className="h4">Details</h2>
            <p><strong>{user.name}</strong><br /><span className="muted">{user.email}</span></p>
            {user.organizer ? (
              <Link to="/organizer" className="btn btn-outline btn-block">My events (organizer)</Link>
            ) : (
              <Link to="/event-submission" className="text-link">Hosting something? Add your event for free</Link>
            )}
          </div>
        </div>

        <div className="aside-card picks">
          <div className="picks-head">
            <div>
              <h2 className="h4"><IconHeart width={18} height={18} /> Favourite categories</h2>
              <p className="muted">Pick up to {MAX_PICKS}. Matching events are highlighted in every city. Change them anytime.</p>
            </div>
            <span className="picks-count">{user.favorites.length}/{MAX_PICKS}</span>
          </div>
          {!user.member && <p className="small muted">Highlights show in the full event lists, which come with membership.</p>}
          <div className="cat-cloud">
            {CATEGORIES.map((c) => {
              const on = user.favorites.includes(c)
              const full = !on && user.favorites.length >= MAX_PICKS
              return (
                <button key={c} className={`cat-pill cat-toggle ${on ? 'is-on' : ''}`} aria-pressed={on} disabled={full} onClick={() => toggle(c)}>
                  {on && <IconCheck width={14} height={14} />} {c}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
