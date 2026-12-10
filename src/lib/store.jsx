// DEMO BACKEND: accounts, payments and form submissions are kept in the browser's
// localStorage so the flows can be clicked through in the design review.
// Replace with the real database, auth and Authorize.net pay link before launch.
import { createContext, useContext, useEffect, useState } from 'react'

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

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const email = read('tue_session', null)
    return email ? read('tue_users', {})[email] || null : null
  })

  useEffect(() => {
    if (user) {
      write('tue_users', { ...read('tue_users', {}), [user.email]: user })
      write('tue_session', user.email)
    } else {
      localStorage.removeItem('tue_session')
    }
  }, [user])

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
  const update = (patch) => setUser((u) => ({ ...u, ...patch }))

  return (
    <AuthContext.Provider value={{ user, signUp, logIn, logOut, update }}>{children}</AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

export const popupSeen = () => read('tue_popup_seen', false)
export const markPopupSeen = () => write('tue_popup_seen', true)
