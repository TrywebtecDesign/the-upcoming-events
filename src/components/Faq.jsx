import { useState } from 'react'

export const FAQ = [
  { group: 'members', q: 'What do I see without a membership?', a: 'Five featured events per city, picked by our team and refreshed every week. Members see the full list.' },
  { group: 'billing', q: 'How much is it?', a: '$19.99 per year. That’s less than a movie ticket for a full year of events in every city we cover.' },
  { group: 'billing', q: 'Can I cancel?', a: 'Yes, anytime from your account. You keep access until the end of the year you paid for.' },
  { group: 'members', q: 'Which cities are covered?', a: 'Live events in 450+ cities across all 50 states and Washington, DC, and we add more every week.' },
  { group: 'members', q: 'Can I choose which events I see first?', a: 'Yes. Pick about three favourite categories in your account and matching events are highlighted in every city.' },
  { group: 'organizers', q: 'I organize events. Do I need to pay?', a: 'No. Adding events is always free. Create a free organizer account and submit your event.' },
  { group: 'organizers', q: 'How long until my event is published?', a: 'Our team reviews every event, usually within one business day, and emails you when it’s live.' },
]

// Accessible accordion: one answer open at a time, animated height.
export function Accordion({ items = FAQ, numbered = false, variant = '' }) {
  const [open, setOpen] = useState(0)
  return (
    <div className={`f-acc ${variant}`}>
      {items.map((f, i) => (
        <div key={f.q} className={`f-item ${open === i ? 'open' : ''}`}>
          <button className="f-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {numbered && <span className="f-n">{String(i + 1).padStart(2, '0')}</span>}
            <span className="f-qt">{f.q}</span>
            <span className="f-pm" aria-hidden="true" />
          </button>
          <div className="f-a"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  )
}
