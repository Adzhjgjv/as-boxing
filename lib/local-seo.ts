/**
 * PureGym Erith is optional.
 * To remove every PureGym mention, set SHOW_PUREGYM to false and rebuild.
 * The name is written only in this file. Search the repo for "PureGym" to confirm.
 */
export const SHOW_PUREGYM = true

export const businessName = 'AS Boxing & Fitness'
export const businessPhoneDisplay = '07946 497738'
export const businessPhoneTel = '+447946497738'
export const businessEmail = 'adamsipika6@gmail.com'
export const businessStreetAddress = 'Belvedere Boxing Club, 66 Gilbert Rd'
export const businessLocality = 'Belvedere'
export const businessPostalCode = 'DA17 5DA'
export const businessCountry = 'GB'
export const businessAddressLine = `${businessStreetAddress}, ${businessLocality} ${businessPostalCode}`
export const businessNap = `${businessName}, ${businessAddressLine}, ${businessPhoneDisplay}`
export const siteUrl = 'https://www.asboxingfitness.com/'
export const instagramUrl = 'https://www.instagram.com/as.boxingfitness/'
export const businessId = 'https://www.asboxingfitness.com/#business'
export const pricesPageUrl = 'https://www.asboxingfitness.com/boxing-coaching-prices'
export const googleBusinessCid = '5091563003234848869'
export const googleMapsUrl = `https://www.google.com/maps?cid=${googleBusinessCid}`
export const googleMapsEmbedUrl =
  'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s5091563003234848869'

export const businessSummary =
  'AS Boxing & Fitness provides one-to-one boxing coaching and boxing personal training at Belvedere Boxing Club, Belvedere, for clients from Bexley, Erith and Belvedere.'

export const coachCredentials =
  'Your coach is a 3x London Champion and an active competitive boxer, currently preparing for the national championships (NACs) in March 2027.'

const pureGymName = 'PureGym Erith'
const pureGymAddress = 'Riverside Shopping Centre, Unit 13, Erith DA8 1RG'

/** Short footer line. Empty when SHOW_PUREGYM is false. */
export const pureGymAlsoLine = SHOW_PUREGYM
  ? `Also training at ${pureGymName}, ${pureGymAddress}.`
  : ''

/** Longer note for contact, FAQ and the Erith page. Empty when SHOW_PUREGYM is false. */
export const pureGymDetailLine = SHOW_PUREGYM
  ? `Also training at ${pureGymName}, ${pureGymAddress}, since 1 December 2026, where the coach is an employed fitness coach and a self-employed personal trainer. This is a second training location, not the business address.`
  : ''

/** Venue clause for the general WhatsApp prefill. */
export const whatsAppVenueClause = SHOW_PUREGYM
  ? `at Belvedere Boxing Club or ${pureGymName}`
  : 'at Belvedere Boxing Club'

/** Where sessions happen. Names PureGym only when SHOW_PUREGYM is true. */
export const whereSessionsSentence = SHOW_PUREGYM
  ? `Sessions are at ${businessAddressLine}, and also at ${pureGymName}, ${pureGymAddress}, by appointment only.`
  : `Sessions are at ${businessAddressLine}, by appointment only.`

export const locationAnswer = SHOW_PUREGYM
  ? `Sessions are at ${businessAddressLine}, by appointment only. ${pureGymDetailLine}`
  : `Sessions are at ${businessAddressLine}, by appointment only.`

export const priceSummary =
  'A single 60-minute 1-to-1 session is £50. A block of 5 is £200 (£40 each), to be used within 6 weeks. A block of 10 is £380, to be used within 12 weeks. A 2-to-1 session is £70 per hour. Small groups (3+) are from £90.'

export const trainingPackages = [
  {
    id: 'single',
    name: 'Single session',
    price: '£50',
    period: '60-minute 1-to-1 session',
    description: 'One hour with your coach. A straightforward way to start.',
    features: [
      '60-minute 1-to-1 session',
      'Booked by appointment',
      'Beginners welcome',
      'Sparring is not required',
    ],
    cta: 'Book a session',
  },
  {
    id: 'block5',
    name: '5-session bundle',
    price: '£200',
    period: '£40 each',
    description: 'Five 60-minute 1-to-1 sessions. Use the block within 6 weeks.',
    features: [
      '5 × 60-minute 1-to-1 sessions',
      '£40 each',
      'Use within 6 weeks',
      '£50 less than five single sessions',
    ],
    cta: 'Book the block of 5',
  },
  {
    id: 'block10',
    name: '10-session bundle',
    price: '£380',
    period: '10 sessions',
    description: 'Ten 60-minute 1-to-1 sessions. Use the block within 12 weeks.',
    features: [
      '10 × 60-minute 1-to-1 sessions',
      'Use within 12 weeks',
      '£120 less than ten single sessions',
    ],
    cta: 'Book the block of 10',
  },
  {
    id: 'two',
    name: '2-to-1 session',
    price: '£70',
    period: 'per hour',
    description: 'Two people training together.',
    features: ['£70 per hour', 'Two people training together', 'Booked by appointment'],
    cta: 'Book 2-to-1',
  },
  {
    id: 'group',
    name: 'Small groups (3+)',
    price: 'from £90',
    period: '3 or more people',
    description: 'Small groups (3+) from £90. Message on WhatsApp to arrange.',
    features: ['Small groups (3+)', 'From £90', 'Message on WhatsApp to arrange'],
    cta: 'Ask about a small group',
  },
] as const

export type TrainingPackageId = (typeof trainingPackages)[number]['id']

export const areaServed = [
  { '@type': 'AdministrativeArea', name: 'Bexley' },
  { '@type': 'City', name: 'Erith' },
  { '@type': 'City', name: 'Belvedere' },
]

export const areaPageLinks = [
  { href: '/boxing-coach-bexley', label: 'boxing coach in Bexley' },
  { href: '/boxing-coach-belvedere', label: 'boxing coach in Belvedere' },
  { href: '/boxing-personal-trainer-erith', label: 'boxing personal trainer in Erith' },
] as const

export const footerAreaLinks = [
  { href: '/boxing-coach-bexley', label: 'Boxing Coach Bexley' },
  { href: '/boxing-coach-belvedere', label: 'Boxing Coach Belvedere' },
  { href: '/boxing-personal-trainer-erith', label: 'Boxing Personal Trainer Erith' },
] as const

export const footerPageLinks = [
  { href: '/', label: 'Home' },
  { href: '/boxing-coaching-prices', label: 'Services & Pricing' },
  { href: '/about', label: 'About' },
  { href: '/boxing-guides', label: 'Boxing Guides' },
  { href: '/contact', label: 'Contact' },
] as const

export const servicesInArea = [
  { href: '/one-to-one-boxing-coaching', label: '1-to-1 boxing coaching' },
  { href: '/boxing-for-beginners-belvedere', label: 'boxing for beginners in Belvedere' },
  { href: '/boxing-fitness-belvedere', label: 'boxing fitness in Belvedere' },
  { href: '/boxing-personal-trainer-bexley', label: 'boxing personal trainer in Bexley' },
  { href: '/private-boxing-training-bexley', label: 'private boxing training in Bexley' },
  { href: '/boxing-coaching-prices', label: 'boxing personal training prices' },
] as const

export const sessionOffers = [
  {
    '@type': 'Offer' as const,
    name: 'Single 60-minute 1-to-1 session',
    price: '50',
    priceCurrency: 'GBP',
    url: pricesPageUrl,
  },
  {
    '@type': 'Offer' as const,
    name: '5-session bundle (used within 6 weeks)',
    price: '200',
    priceCurrency: 'GBP',
    url: pricesPageUrl,
  },
  {
    '@type': 'Offer' as const,
    name: '10-session bundle (used within 12 weeks)',
    price: '380',
    priceCurrency: 'GBP',
    url: pricesPageUrl,
  },
  {
    '@type': 'Offer' as const,
    name: '2-to-1 session (per hour)',
    price: '70',
    priceCurrency: 'GBP',
    url: pricesPageUrl,
  },
  {
    '@type': 'Offer' as const,
    name: 'Small group session, 3+ people (from)',
    priceSpecification: {
      '@type': 'PriceSpecification' as const,
      minPrice: '90',
      priceCurrency: 'GBP',
    },
    url: pricesPageUrl,
  },
]

export const originalTitleSlugs = new Set([
  'boxing-fitness-training',
  'boxing-conditioning',
  'boxing-for-confidence',
  'boxing-for-weight-loss',
  'first-boxing-session',
  'private-boxing-vs-group-classes',
  'boxing-training-faq',
  'boxing-gloves-and-hand-wraps',
  'boxing-stance-for-beginners',
  'how-to-throw-a-jab',
  'boxing-footwork-for-beginners',
  'boxing-guard-basics',
  'boxing-warm-up',
  'how-often-should-you-box',
  'boxing-training-mistakes',
  'boxing-fitness-workout',
])

export function pageLocalRole(page: { slug: string; kind: string }): 'area' | 'service' | 'guide' {
  if (page.slug === 'boxing-coach-bexley') return 'area'
  if (page.kind === 'service') return 'service'
  return 'guide'
}

export function professionalServiceSchema() {
  return {
    '@type': 'ProfessionalService',
    '@id': businessId,
    name: businessName,
    url: siteUrl,
    image: 'https://www.asboxingfitness.com/image.webp',
    logo: 'https://www.asboxingfitness.com/logo.webp',
    telephone: businessPhoneDisplay,
    email: businessEmail,
    priceRange: '£50–£380',
    address: {
      '@type': 'PostalAddress',
      streetAddress: businessStreetAddress,
      addressLocality: businessLocality,
      addressRegion: 'Bexley',
      postalCode: businessPostalCode,
      addressCountry: businessCountry,
    },
    areaServed,
    knowsLanguage: ['English', 'Polish'],
    sameAs: [instagramUrl],
    description: businessSummary,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 51.4915113,
      longitude: 0.1459151,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: businessPhoneDisplay,
      contactType: 'bookings',
      availableLanguage: ['English', 'Polish'],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Boxing personal training sessions',
      itemListElement: sessionOffers,
    },
  }
}
