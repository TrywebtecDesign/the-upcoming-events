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

// Wide crowd/scene shots for city page headers (until each city has its own photo).
const CITY_HEROES = [2342409, 1303753, 2342413, 3892904, 7081216, 35805031, 20208915, 15103614]
export const cityHero = (slug) => CITY_HEROES[[...slug].reduce((a, c) => a + c.charCodeAt(0), 0) % CITY_HEROES.length]
