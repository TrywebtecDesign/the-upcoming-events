import { useEffect, useId, useRef, useState } from 'react'
import { FaChevronDown, FaCheck, FaMagnifyingGlass } from 'react-icons/fa6'

// Accessible custom select: button + listbox popover, optional search,
// keyboard navigation (arrows, Enter, Escape, type to search) and outside-click close.
export default function Dropdown({ label, value, onChange, options, placeholder, icon: Icon, disabled = false, searchable = false }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const root = useRef(null)
  const list = useRef(null)
  const search = useRef(null)
  const id = useId()

  // Match the start of any word ("ne" → Nebraska, Nevada, New York; "york" → New York).
  const q = query.trim().toLowerCase()
  const shown = q ? options.filter((o) => o.label.toLowerCase().split(/[\s-]+/).some((w) => w.startsWith(q)) || o.label.toLowerCase().startsWith(q)) : options
  const current = options.find((o) => o.value === value)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => !root.current?.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  useEffect(() => {
    if (!open) return
    if (searchable) search.current?.focus()
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [open, searchable])

  const openList = () => {
    if (disabled) return
    setQuery('')
    setActive(Math.max(0, options.findIndex((o) => o.value === value)))
    setOpen(true)
  }

  const pick = (o) => {
    onChange(o.value)
    setOpen(false)
    root.current?.querySelector('button')?.focus()
  }

  const onKey = (e) => {
    if (!open) {
      if (['ArrowDown', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openList() }
      return
    }
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false) }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(shown.length - 1, a + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)) }
    else if (e.key === 'Enter' && shown[active]) { e.preventDefault(); pick(shown[active]) }
  }

  useEffect(() => {
    list.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [active])

  return (
    <div className={`dd ${open ? 'is-open' : ''} ${disabled ? 'is-disabled' : ''}`} ref={root} onKeyDown={onKey}>
      <button
        type="button"
        className="dd-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
      >
        {Icon && <Icon className="dd-icon" />}
        <span className="dd-text">
          {label && <small>{label}</small>}
          <span className={current ? '' : 'dd-placeholder'}>{current ? current.label : placeholder}</span>
        </span>
        <FaChevronDown className="dd-chev" />
      </button>
      {open && (
        <div className="dd-panel">
          {searchable && (
            <label className="dd-search">
              <FaMagnifyingGlass />
              <span className="sr-only">Search</span>
              <input ref={search} value={query} placeholder="Search…" onChange={(e) => { setQuery(e.target.value); setActive(0) }} />
            </label>
          )}
          <ul className="dd-list" role="listbox" id={`${id}-list`} ref={list}>
            {shown.map((o, i) => (
              <li
                key={o.value}
                role="option"
                aria-selected={o.value === value}
                className={`dd-opt ${i === active ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => { e.preventDefault(); pick(o) }}
              >
                <span className="dd-opt-label">{o.label}</span>
                {o.meta && <span className="dd-meta">{o.meta}</span>}
                {o.value === value && <FaCheck className="dd-check" />}
              </li>
            ))}
            {!shown.length && <li className="dd-empty">No matches</li>}
          </ul>
        </div>
      )}
    </div>
  )
}
