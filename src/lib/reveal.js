import { useEffect } from 'react'

// Scroll-reveal: after each route renders, tag section content with .reveal and fade it
// in (staggered within its parent) when it enters the viewport. Heroes animate on load in CSS.
const TARGETS = [
  '.section-head', '.v1-head', '.s-head',
  'section h2', '.lead',
  '.event-card', '.more-card', '.event-row', '.city-card', '.aside-card',
  '.why-media', '.compare-col', '.cat-pill',
  '.m5-preview', '.m5-points li',
  '.lo-loop', '.lo-org',
  '.p2', '.t1-step', '.f-acc', '.f2-foot',
  '.v1-row', '.b3', '.rounded-img', '.loop-box',
  '.state-group', '.c1', '.legal-toc', '.legal-summary', '.legal-section', '.legal-contact',
  '.account-grid > *', '.picks', '.gate-card', '.saved-contact', '.submit-form fieldset',
  '.steps > *', '.benefit', '.faq details',
].join(',')

export function useReveal(pathname) {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let io
    const raf = requestAnimationFrame(() => {
      const els = [...document.querySelectorAll(`main ${TARGETS.split(',').join(', main ')}`)]
        .filter((el) => !el.closest('.hero, .page-hero, .city-hero, .event-hero, .cv-frame, .hero + section, .page-hero + section, .city-hero + section, .event-hero + section') && !el.classList.contains('reveal'))
      // Skip anything nested inside another target so content never animates twice.
      const set = new Set(els)
      const top = els.filter((el) => { for (let p = el.parentElement; p; p = p.parentElement) if (set.has(p)) return false; return true })

      // Stagger siblings that reveal together (cards in a grid, rows in a list).
      const counts = new Map()
      top.forEach((el) => {
        const n = counts.get(el.parentElement) || 0
        counts.set(el.parentElement, n + 1)
        el.style.setProperty('--rd', `${Math.min(n, 8) * 70}ms`)
        el.classList.add('reveal')
      })

      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      )
      top.forEach((el) => io.observe(el))
    })

    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
    }
  }, [pathname])
}
