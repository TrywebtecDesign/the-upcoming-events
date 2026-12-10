// SAMPLE DATA for the design review: generated events, not real listings.
// The real events come from the client's Wix export and their admin.
import { CITIES } from './places'

// True while the listings are generated samples. Event structured data (schema.org/Event)
// is only published for real listings: fake events in rich results break Google's guidelines.
export const SAMPLE_DATA = true

// [title, category, venue, time, price, description, Pexels photo ids]
const TEMPLATES = [
  ['{city} Night Market', 'Market', 'Downtown Plaza', '5:00 PM', 'Free', 'Local makers, street food and live music under string lights.', [1366594, 28074076]],
  ['Saturday Farmers Market', 'Farmers Market', 'Riverside Park', '8:00 AM', 'Free', 'Seasonal produce, baked goods, flowers and coffee from regional farms.', [27592995, 868110, 34523107]],
  ['Vintage & Makers Pop-up', 'Pop-up', 'The Warehouse Collective', '11:00 AM', 'Free', 'Twenty-plus independent sellers with vintage clothing, prints and handmade goods.', [8311880, 17191515]],
  ['Open House: Craftsman Bungalow', 'Open House', 'Maple Street', '1:00 PM', 'Free', 'Walk through a renovated 3-bed home with the listing agent on site for questions.', [7937763, 7937209]],
  ['Family Fun Day in the Park', 'Family', 'Central Park Pavilion', '10:00 AM', 'Free', 'Face painting, bouncy castles, a petting zoo and food trucks for all ages.', [5997694, 19230078]],
  ['Sunset Rooftop Concert', 'Concert', 'Skyline Rooftop', '7:30 PM', '$25', 'An open-air evening with a local headliner and two opening acts.', [4218027, 7081216, 5193532]],
  ['{city} Food Truck Festival', 'Craft Beer / Food / Wine', 'Fairgrounds', '12:00 PM', '$5', 'Over thirty food trucks, a beer garden and lawn games.', [10130181, 37255841]],
  ['Stand-up Comedy Showcase', 'Comedy', 'The Laugh Spot', '8:00 PM', '$18', 'Five touring and local comics in one fast-paced night.', [1840320, 35481826]],
  ['First Friday Art Walk', 'Art / Culture', 'Arts District', '6:00 PM', 'Free', 'Galleries and studios open late with artists, music and pop-up bars.', [3848898, 19242076]],
  ['Neighborhood Yard Sale', 'Yard Sale', 'Oak Hills', '7:00 AM', 'Free', 'Forty homes on one route, maps handed out at the entrance.', [12377802]],
  ['Pub Trivia Championship', 'Games / Quiz / Trivia', 'The Copper Tap', '7:00 PM', 'Free', 'Teams of up to six, prizes for the top three tables.', [5858205, 10412820]],
  ['Hands-on Pottery Workshop', 'Workshop', 'Clay Studio', '2:00 PM', '$45', 'Learn the wheel in two hours and take home your own piece.', [40895223, 37222842]],
  ['Brewery Block Party', 'Craft Beer / Food / Wine', 'Old Mill Brewing', '3:00 PM', 'Free', 'Small-batch releases, live bands and a dog-friendly patio.', [1301390, 5532996]],
  ['Sunrise Yoga by the Water', 'Health / Spirituality', 'Lakeside Lawn', '7:00 AM', '$10', 'An all-levels flow outdoors. Bring a mat and water.', [36715606, 8436610]],
  ['Charity 5K Fun Run', 'Charity / Fundraiser', 'City Hall Steps', '8:30 AM', '$30', 'Run or walk for the local food bank. Medals for every finisher.', [35261924, 37547761]],
  ['Jazz on the Square', 'Live Entertainment', 'Town Square', '6:30 PM', 'Free', 'A free evening of jazz standards with picnic seating.', [1365167, 16118368]],
  ['Small Business Networking Mixer', 'Business / Networking', 'Innovation Hub', '5:30 PM', 'Free', 'Meet founders, freelancers and local business owners over drinks.', [8761648, 8349428]],
  ['Holiday Lights Market', 'Seasonal', 'Main Street', '4:00 PM', 'Free', 'Gift stalls, hot cocoa, carolers and the big tree lighting.', [29820836, 29732298]],
  ['Guided Sunset Hike', 'Outdoors / Recreation', 'Ridge Trailhead', '4:30 PM', 'Free', 'A moderate 3-mile loop with a local guide. Headlamps recommended.', [35756331, 29835821]],
  ['Late-night Dance Party', 'Nightlife', 'Club Neon', '10:00 PM', '$15', 'Resident DJs spinning house and throwbacks until late.', [5152595, 17895798]],
  ['Kids Science Saturday', 'Science', 'Discovery Museum', '10:30 AM', '$8', 'Experiments, slime-making and a planetarium show for kids 5 to 12.', [8471975, 3992949]],
  ['Flea Market Sunday', 'Flea Market', 'Drive-in Lot', '8:00 AM', '$2', 'Antiques, records, tools and collectibles from over 100 vendors.', [31815932, 16210086]],
  ['Holiday Parade', 'Parade', 'Main Street', '11:00 AM', 'Free', 'Floats, marching bands and community groups along the main route.', [4720175, 22883038]],
  ['Game Day Watch Party', 'Watch Party', 'The Sports Den', '5:00 PM', 'Free', 'Big screens, wing specials and giveaways at every score.', [36766071, 36766080]],
  ['Karaoke Thursdays', 'Karaoke', 'Encore Lounge', '9:00 PM', 'Free', 'Open mic karaoke with a full song book and drink specials.', [29298514, 30489716]],
  ['Pet Adoption Pop-up', 'Pet-Friendly', 'Greenway Park', '11:00 AM', 'Free', 'Meet adoptable dogs and cats from local shelters.', [16614830, 12195420]],
]

const NEIGHBORHOODS = ['Downtown', 'Midtown', 'Old Town', 'Riverside', 'East Side', 'West End', 'Uptown', 'Arts District']

function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function rng(seed) {
  let s = seed
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

export const toISO = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

// Event dates are relative to a reference day (YYYY-MM-DD). Pages pass the day from useToday(),
// so prerendered HTML (built on one day) hydrates cleanly and then updates to the visitor's day.
export const todayISO = () => toISO(new Date())

function addDays(iso, n) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d + n)
}

function buildCity(city, iso) {
  const rand = rng(hash(city.slug))
  const order = [...TEMPLATES.keys()].sort(() => rand() - 0.5)
  return order.slice(0, 20).map((t, i) => {
    const [title, category, venue, time, price, description, photos] = TEMPLATES[t]
    const featured = i < 5
    // Featured events fall within the next 7 days; the rest spread over 3 weeks.
    const day = featured ? Math.floor(rand() * 7) : Math.floor(rand() * 21)
    const hood = NEIGHBORHOODS[Math.floor(rand() * NEIGHBORHOODS.length)]
    return {
      id: `${city.slug}-${t}`,
      city: city.slug,
      title: title.replace('{city}', city.name),
      category,
      date: toISO(addDays(iso, day)),
      time,
      venue,
      area: `${hood}, ${city.name}`,
      price,
      description,
      image: photos[hash(city.slug + t) % photos.length],
      featured,
      organizer: `${city.name} ${['Events Co.', 'Community Group', 'Collective', 'Promotions'][t % 4]}`,
      website: '#',
      tickets: price === 'Free' ? null : '#',
    }
  })
}

const cache = new Map()
function byCity(iso = todayISO()) {
  if (!cache.has(iso)) cache.set(iso, Object.fromEntries(CITIES.map((c) => [c.slug, buildCity(c, iso)])))
  return cache.get(iso)
}

const byDate = (a, b) => a.date.localeCompare(b.date) || toMinutes(a.time) - toMinutes(b.time)

function toMinutes(t) {
  const [hm, ap] = t.split(' ')
  let [h, m] = hm.split(':').map(Number)
  if (ap === 'PM' && h !== 12) h += 12
  if (ap === 'AM' && h === 12) h = 0
  return h * 60 + m
}

export const featuredFor = (citySlug, iso) => (byCity(iso)[citySlug] || []).filter((e) => e.featured).sort(byDate)
export const allFor = (citySlug, iso) => [...(byCity(iso)[citySlug] || [])].sort(byDate)
export const lockedCount = (citySlug, iso) => (byCity(iso)[citySlug] || []).filter((e) => !e.featured).length
export const getEvent = (id, iso) => {
  const all = byCity(iso)
  const city = Object.keys(all).find((c) => id.startsWith(c + '-'))
  return city ? all[city].find((e) => e.id === id) : undefined
}

export function formatDate(iso, opts = { weekday: 'short', month: 'short', day: 'numeric' }) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', opts)
}

export function dateParts(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  return {
    day: d,
    month: dt.toLocaleDateString('en-US', { month: 'short' }),
    weekday: dt.toLocaleDateString('en-US', { weekday: 'short' }),
  }
}

export const nextDays = (n, iso = todayISO()) => Array.from({ length: n }, (_, i) => toISO(addDays(iso, i)))
