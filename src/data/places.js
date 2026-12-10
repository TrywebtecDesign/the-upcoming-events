// States keep the current /states-1/[state] URLs; cities keep /cities/[city].
const STATE_NAMES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois',
  'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts',
  'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota',
  'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming',
]

export const slugify = (s) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const STATES = STATE_NAMES.map((name) => ({ name, slug: slugify(name) }))

// Sample cities for the design review. The real list (450–500 cities with live
// events) comes from the client's Wix export.
const CITY_ROWS = [
  ['Reno', 'nevada', 'The Biggest Little City mixes casino-row shows with a creative Midtown, Truckee River walks and Lake Tahoe a short drive away.'],
  ['Las Vegas', 'nevada', 'Beyond the Strip, Las Vegas has a busy local calendar: Arts District first Fridays, food halls, pop-up markets and family weekends.'],
  ['Henderson', 'nevada', 'Henderson pairs quiet parks with a lively Water Street District, so weekends here run from farmers markets to outdoor concerts.'],
  ['Sparks', 'nevada', 'Sparks is home to Victorian Square, where much of the city’s year of street festivals, car shows and markets happens.'],
  ['Carson City', 'nevada', 'Nevada’s capital keeps a small-town calendar of history walks, local markets and family events close to the Sierra.'],
  ['Bend', 'oregon', 'Bend is an outdoor town first, with river floats, trail runs and a craft brewery scene that fills the evenings.'],
  ['Portland', 'oregon', 'Portland is known for makers markets, food carts, small music venues and neighborhood street fairs nearly every weekend.'],
  ['Tampa', 'florida', 'Tampa’s Riverwalk, Ybor City and waterfront parks host markets, festivals and live music all year.'],
  ['Orlando', 'florida', 'Past the theme parks, Orlando has lakeside farmers markets, a growing food scene and family events in every neighborhood.'],
  ['Miami', 'florida', 'Miami runs late: rooftop parties, art walks in Wynwood, beach yoga and pop-ups across the city.'],
  ['Austin', 'texas', 'Austin’s calendar is built around live music, food trucks, outdoor swimming holes and markets on the East Side.'],
  ['Houston', 'texas', 'Houston’s neighborhoods each bring something different, from museum nights to food festivals and community markets.'],
  ['Dallas', 'texas', 'Dallas mixes the Arts District with Deep Ellum music, brewery patios and family weekends at Fair Park.'],
  ['Nashville', 'tennessee', 'Music City has more than honky-tonks: songwriter nights, makers markets and neighborhood festivals fill the week.'],
  ['Atlanta', 'georgia', 'Atlanta’s BeltLine ties together markets, street art, food halls and outdoor events across the city.'],
  ['Chicago', 'illinois', 'Chicago’s neighborhoods host street fests, lakefront events and comedy shows almost every night of the week.'],
  ['Denver', 'colorado', 'Denver pairs brewery taprooms and RiNo art walks with mountain day trips and outdoor concerts.'],
  ['Phoenix', 'arizona', 'Phoenix makes the most of its sunny months with night markets, desert hikes, festivals and patio concerts.'],
  ['San Diego', 'california', 'San Diego’s calendar runs outdoors: beach events, Balboa Park festivals, food markets and craft beer.'],
  ['Los Angeles', 'california', 'Los Angeles has something on every night, from pop-up shops and comedy clubs to open houses and night markets.'],
  ['Seattle', 'washington', 'Seattle’s neighborhoods host farmers markets, live music and maker pop-ups whatever the weather.'],
  ['Charlotte', 'north-carolina', 'Charlotte mixes South End breweries, greenway events and a busy weekend festival season.'],
  ['New York', 'new-york', 'New York packs more into a week than most cities do in a year: markets, shows, pop-ups and street fairs in all five boroughs.'],
  ['Boston', 'massachusetts', 'Boston’s calendar runs from waterfront festivals and college lectures to neighborhood markets and sports nights.'],
]

export const CITIES = CITY_ROWS.map(([name, state, intro]) => ({
  name,
  slug: slugify(name),
  state,
  intro,
}))

export const getState = (slug) => STATES.find((s) => s.slug === slug)
export const getCity = (slug) => CITIES.find((c) => c.slug === slug)
export const citiesIn = (stateSlug) => CITIES.filter((c) => c.state === stateSlug)

export const DEFAULT_CITY = 'reno'
