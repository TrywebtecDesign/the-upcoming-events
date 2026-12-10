// Free stock photos from Pexels (https://www.pexels.com/license/), served from the Pexels CDN.
// Rule: every slot on the site has its own photo, so no photo appears in two places.
// Event photos are sample data: each event type has its own photos; real listings bring their own.
export const px = (id, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

// Full-width background photo: 800px wide on phones, `w` on larger screens (with the .rbg class).
// The prerendered pages preload the same two sizes for the hero.
export const rbg = (id, w = 1920) => ({ '--bg': `url(${px(id, w)})`, '--bg-sm': `url(${px(id, 800)})` })

// Home
export const HERO_IMAGE = 2342409 // festival crowd, woman cheering
export const WHY_IMAGE = 16817336 // vendor at an outdoor market
export const MEMBERS_PREVIEW_IMAGE = 38138836 // busy street festival
export const MORE_CARD_IMAGE = 39004762 // concert crowd under stage lights
export const LOOP_IMAGE = 35555152 // night concert crowd (stay in the loop + organizers)
export const ORGANIZER_IMAGE = 7648057 // organizers at a venue (home card)

// Membership
export const MEMBERSHIP_IMAGE = 3764547 // friends on a sofa (hero)
export const FAQ_IMAGE = 28457979 // daytime festival crowd

// Accounts, pop-up, organizers
export const POPUP_IMAGE = 19623369 // friends checking their phones
export const LOGIN_IMAGE = 38352555 // two friends laughing at a social event
export const SIGNUP_IMAGE = 12858890 // friends at an outdoor festival
export const ORGANIZER_HERO_IMAGE = 5866870 // stall holder at a market
export const ORGANIZER_SIGNUP_IMAGE = 6172482 // planning an event on paper

// About, contact, legal
export const ABOUT_IMAGE = 1303753 // friends at an evening event (hero)
export const MISSION_IMAGE = 14372393 // street festival dancers
export const CONTACT_IMAGE = 7149147 // friends sharing a phone (hero)
export const CONTACT_PANEL_IMAGE = 31492396 // smiling friends
export const LEGAL_IMAGE = 8815843 // signing a document

// Explore / states / cities
export const STATES_IMAGE = 20208915 // city skyline at night (Explore hero)
export const STATE_FALLBACK_IMAGE = 17702304 // open road (states without live events yet)
export const LOOP_CTA_IMAGE = 1179581 // concert crowd (stay in the loop box, state/city pages)

const STATE_IMAGES = {
  nevada: 9857650, // Nevada desert range
  oregon: 3493805, // Mount Hood at dusk
  florida: 9400874, // Florida Keys bridge
  texas: 25003437, // Texas skyline at night
  tennessee: 5971383, // Smoky Mountains
  georgia: 32637443, // Savannah oak-lined road
  illinois: 12026794, // Starved Rock waterfall
  colorado: 919201, // Rocky Mountains
  arizona: 19330661, // Grand Canyon
  california: 32832319, // California beach
  washington: 18815441, // Mount Rainier
  'north-carolina': 35390107, // Blue Ridge Mountains
  'new-york': 35490417, // Hudson Valley
  massachusetts: 35674150, // Cape Cod lighthouse
}

const CITY_IMAGES = {
  reno: 6349249, // retro motel neon, Reno
  'las-vegas': 11052956, // Las Vegas Strip
  henderson: 8527332, // Lake Mead
  sparks: 6611383, // hot-air balloon (Great Reno Balloon Race)
  'carson-city': 20763009, // Lake Tahoe
  bend: 13861612, // kayaks on the Deschutes
  portland: 432361, // Portland at night
  tampa: 14724734, // Tampa aerial
  orlando: 11988945, // Lake Eola sunset
  miami: 33416029, // Ocean Drive, Miami Beach
  austin: 18583622, // Austin and Lady Bird Lake
  houston: 15353653, // Houston at night
  dallas: 13250722, // Dallas skyline
  nashville: 29319088, // Broadway honky-tonks, Nashville
  atlanta: 33133727, // Atlanta skyline
  chicago: 2155985, // Chicago skyline at night
  denver: 16108565, // Denver skyline
  phoenix: 32371656, // Phoenix desert sunset
  'san-diego': 813793, // San Diego bay
  'los-angeles': 35291216, // downtown Los Angeles
  seattle: 2793452, // Space Needle
  charlotte: 20018783, // Charlotte skyline
  'new-york': 1461370, // Manhattan
  boston: 40010149, // Boston waterfront
}

export const cityHero = (slug) => CITY_IMAGES[slug] || STATES_IMAGE
export const stateHero = (slug) => STATE_IMAGES[slug] || STATE_FALLBACK_IMAGE

// Named photos used by sections and the internal concept pages.
export const IMG = {
  crowdDay: FAQ_IMAGE,
  crowdNight: LOOP_IMAGE,
  couple: 15396864,
  family: 31898212,
  picnic: 7669127,
  phone: 1523941,
  market: WHY_IMAGE,
  team: 7710206,
  teamTalk: 8117476,
  handshake: 7734571,
  friendsMap: 9943247,
  smiling: CONTACT_PANEL_IMAGE,
  volunteer: 6568957,
  teacher: 5905923,
  teacher2: 18931276,
  teacher3: 7156144,
  handsUp: 12716111,
  pizza: 6068717,
  pizzaKids: 8104166,
  trophy: 7005560,
}

// Kept for older imports
export const MEMBERS_IMAGE = 1523941
