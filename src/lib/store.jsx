// DEMO BACKEND: accounts, payments and form submissions are kept in the browser's
// localStorage so the flows can be clicked through in the design review.
// Replace with the real database, auth and Authorize.net pay link before launch.
import { createContext, useContext, useSyncExternalStore } from 'react'

const read = (k, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? fallback
  } catch {
    return fallback
  }
}
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))

export function saveLead(lead) {
  write('tue_leads', [...read('tue_leads', []), { ...lead, at: new Date().toISOString() }])
}

const AuthContext = createContext(null)

// Signed-in user, kept in localStorage. A small external store so prerendered pages
// hydrate as "signed out" (server snapshot) and then switch to the saved session.
let current
const listeners = new Set()
const getUser = () => {
  if (current === undefined) {
    const email = read('tue_session', null)
    current = email ? read('tue_users', {})[email] || null : null
  }
  return current
}
const setUser = (u) => {
  current = u
  if (u) {
    write('tue_users', { ...read('tue_users', {}), [u.email]: u })
    write('tue_session', u.email)
  } else {
    localStorage.removeItem('tue_session')
  }
  listeners.forEach((l) => l())
}
const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function AuthProvider({ children }) {
  const user = useSyncExternalStore(subscribe, getUser, () => null)

  const signUp = ({ name, email, organizer }) => {
    const existing = read('tue_users', {})[email]
    if (existing) return { error: 'An account with this email already exists. Log in instead.' }
    setUser({
      name,
      email,
      member: false,
      favorites: [],
      organizer: organizer || null,
      submissions: [],
      createdAt: new Date().toISOString(),
    })
    return {}
  }

  const logIn = ({ email }) => {
    const existing = read('tue_users', {})[email]
    if (!existing) return { error: 'We couldn’t find an account with that email.' }
    setUser(existing)
    return {}
  }

  const logOut = () => setUser(null)
  const update = (patch) => setUser({ ...getUser(), ...patch })

  return (
    <AuthContext.Provider value={{ user, signUp, logIn, logOut, update }}>{children}</AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

export const popupSeen = () => read('tue_popup_seen', false)
export const markPopupSeen = () => write('tue_popup_seen', true)
