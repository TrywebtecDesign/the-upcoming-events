import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { PopupProvider } from './components/Popup'
import { AuthProvider } from './lib/store'
import Home from './pages/Home'
import States from './pages/States'
import State from './pages/State'
import City from './pages/City'
import Event from './pages/Event'
import Membership from './pages/Membership'
import { Login, Signup } from './pages/Auth'
import Account from './pages/Account'
import { AddEvent, MyEvents } from './pages/Organizer'
import About from './pages/About'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PopupProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="states" element={<States />} />
              <Route path="states-1/:state" element={<State />} />
              <Route path="cities/:city" element={<City />} />
              <Route path="events/:id" element={<Event />} />
              <Route path="membership" element={<Membership />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />
              <Route path="account" element={<Account />} />
              <Route path="event-submission" element={<AddEvent />} />
              <Route path="organizer" element={<MyEvents />} />
              <Route path="about" element={<About />} />
              <Route path="contact-us" element={<Contact />} />
              <Route path="privacy-policy" element={<Legal doc="privacy" />} />
              <Route path="terms-of-use" element={<Legal doc="terms" />} />
              {/* Old Wix URLs (also 301-redirected in vercel.json) */}
              <Route path="blank" element={<Navigate to="/membership" replace />} />
              <Route path="about-3" element={<Navigate to="/about" replace />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </PopupProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
