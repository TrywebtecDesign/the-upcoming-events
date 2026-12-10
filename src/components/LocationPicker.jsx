import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { STATES, citiesIn } from '../data/places'
import { IconPin, IconSearch } from './Icons'

// State → city picker. Goes to the city page, or the state page if no city is chosen.
export default function LocationPicker({ initialState = '', initialCity = '', compact = false, onPick }) {
  const [state, setState] = useState(initialState)
  const [city, setCity] = useState(initialCity)
  const navigate = useNavigate()
  const cities = state ? citiesIn(state) : []

  const go = (e) => {
    e.preventDefault()
    if (onPick) return onPick({ state, city })
    if (city) navigate(`/cities/${city}`)
    else if (state) navigate(`/states-1/${state}`)
    else navigate('/states')
  }

  return (
    <form className={`picker ${compact ? 'picker-compact' : ''}`} onSubmit={go} role="search" aria-label="Find events by location">
      <label className="picker-field">
        <IconPin />
        <span className="sr-only">State</span>
        <select value={state} onChange={(e) => { setState(e.target.value); setCity('') }}>
          <option value="">Choose a state</option>
          {STATES.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
        </select>
      </label>
      <label className="picker-field">
        <span className="sr-only">City</span>
        <select value={city} onChange={(e) => setCity(e.target.value)} disabled={!state}>
          <option value="">{state ? (cities.length ? 'Choose a city' : 'All cities') : 'Then a city'}</option>
          {cities.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </label>
      <button className="btn btn-primary picker-btn">
        <IconSearch /> <span>Find events</span>
      </button>
    </form>
  )
}
