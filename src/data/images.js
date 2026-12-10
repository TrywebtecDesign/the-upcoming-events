// Free stock photos from Pexels (https://www.pexels.com/license/), served from the Pexels CDN.
// Swap for licensed Shutterstock or client photos before launch if preferred.
export const px = (id, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

export const HERO_IMAGE = 2342409
export const ABOUT_IMAGE = 1303753
export const MEMBERSHIP_IMAGE = 3764547
export const ORGANIZER_IMAGE = 7648057
export const CONTACT_IMAGE = 7149147
export const STATES_IMAGE = 20208915
export const WHY_IMAGE = 16817336
export const MEMBERS_IMAGE = 1523941
export const LEGAL_IMAGE = 9943247

// Concept pages
export const IMG = {
  crowdDay: 28457979,
  crowdNight: 35555152,
  couple: 15396864,
  family: 31898212,
  picnic: 7669127,
  phone: 1523941,
  market: 16817336,
  team: 7710206,
  teamTalk: 8117476,
  handshake: 7734571,
  friendsMap: 9943247,
  smiling: 31492396,
  volunteer: 6568957,
  teacher: 5905923,
  teacher2: 18931276,
  teacher3: 7156144,
  handsUp: 12716111,
  pizza: 6068717,
  pizzaKids: 8104166,
  trophy: 7005560,
}

// Wide crowd/scene shots for city page headers (until each city has its own photo).
const CITY_HEROES = [2342409, 1303753, 2342413, 3892904, 7081216, 35805031, 20208915, 15103614]
export const cityHero = (slug) => CITY_HEROES[[...slug].reduce((a, c) => a + c.charCodeAt(0), 0) % CITY_HEROES.length]
