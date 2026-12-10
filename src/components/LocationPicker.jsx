import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaLocationDot, FaCity, FaMagnifyingGlass } from 'react-icons/fa6'
import Dropdown from './Dropdown'
import { STATES, citiesIn } from '../data/places'

const plural = (n) => `${n} ${n === 1 ? 'city' : 'cities'}`
const STATE_OPTIONS = STATES.map((s) => {
  const n = citiesIn(s.slug).length
  return { value: s.slug, label: s.name, meta: n ? plural(n) : null }
})

// State → city picker. Goes to the city page, or the state page if no city is chosen.
export default function LocationPicker({ initialState = '', initialCity = '', compact = false, onPick }) {
  const [state, setState] = useState(initialState)
  const [city, setCity] = useState(initialCity)
  const navigate = useNavigate()
  const cities = state ? citiesIn(state) : []
  const cityOptions = cities.map((c) => ({ value: c.slug, label: c.name }))

  const go = (e) => {
    e.preventDefault()
    if (onPick) return onPick({ state, city })
    if (city) navigate(`/cities/${city}`)
    else if (state) navigate(`/states-1/${state}`)
    else navigate('/states')
  }

  return (
    <form className={`picker ${compact ? 'picker-compact' : ''}`} onSubmit={go} role="search" aria-label="Find events by location">
      <Dropdown
        label={compact ? 'State' : undefined}
        icon={FaLocationDot}
        value={state}
        onChange={(v) => { setState(v); setCity('') }}
        options={STATE_OPTIONS}
        placeholder="Choose a state"
        searchable
      />
      <Dropdown
        label={compact ? 'City' : undefined}
        icon={FaCity}
        value={city}
        onChange={setCity}
        options={cityOptions}
        placeholder={!state ? 'Then a city' : cities.length ? 'Choose a city' : 'All cities'}
        disabled={!state || !cities.length}
      />
      <button className="btn btn-primary picker-btn">
        <FaMagnifyingGlass /> <span>Find events</span>
      </button>
    </form>
  )
}
