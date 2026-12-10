import { useSyncExternalStore } from 'react'
import { todayISO } from '../data/events'

const subscribe = () => () => {}

// The day a prerendered page was built (meta tag written by scripts/prerender.mjs).
// While hydrating, React renders with this day so the HTML matches, then switches to today.
const buildDay = () =>
  (typeof document !== 'undefined' && document.querySelector('meta[name="build-date"]')?.content) || todayISO()

export const useToday = () => useSyncExternalStore(subscribe, todayISO, buildDay)
