/**
 * PureGym Erith is optional.
 * To remove every PureGym mention, set SHOW_PUREGYM to false and rebuild.
 * The name is written only in this file. It is rendered in the homepage hero,
 * the homepage location FAQ, /about and /contact.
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
  'AS Boxing & Fitness provides one-to-one boxing coaching at Belvedere Boxing Club, Belvedere, for clients from Bexley, Erith and Belvedere.'

export const coachCredentials =
  'Your coach is a 3x London Champion and an active competitive boxer, No. 2 in England in 2023, with 40+ fights. Wins include King of the Ring, a big boxing cup in Sweden, and the Capital Cup. Your coach is a Level 3 Personal Trainer and a GB Boxing Tutor, and is fully insured.'

const pureGymName = 'PureGym Erith'
const pureGymAddress = 'Riverside Shopping Centre, Unit 13, Erith DA8 1RG'

export const heroIntro =
  'AS Boxing & Fitness is a personal trainer for Bexley, Erith and Belvedere. Gym sessions for strength, fat loss or your first steps in training take place in Erith, with boxing added if you want it. Boxing sessions also run at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Your coach is a Level 3 Personal Trainer and GB Boxing Tutor, a 3x London Champion and an active competitor, and coaches in English and Polish. Sessions start at £50. Book on WhatsApp.'

/** About and contact. Empty when SHOW_PUREGYM is false, so no gym-PT claim remains. */
export const pureGymTrainsClientsLine = SHOW_PUREGYM
  ? `Boxing sessions at Belvedere Boxing Club; boxing and gym personal training at ${pureGymName}, ${pureGymAddress}.`
  : ''

/** Boxing at Belvedere. Does not claim gym training there, and does not say it is the only venue. */
export const whereSessionsSentence = `Boxing sessions are at ${businessAddressLine}, by appointment.`

/** Homepage location FAQ. The PureGym name is omitted when SHOW_PUREGYM is false. */
export const homepageLocationAnswer = SHOW_PUREGYM
  ? `Gym personal training is at ${pureGymName}, ${pureGymAddress}. Boxing sessions are at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA, and boxing can be added to gym sessions in Erith. Juniors sessions are at Belvedere Boxing Club only.`
  : 'Gym personal training is at a gym in Erith. Boxing sessions are at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Juniors sessions are at Belvedere Boxing Club only.'

export const erithLocationLine = SHOW_PUREGYM
  ? "Sessions take place at PureGym Erith, where I'm a licensed personal trainer. This is my own service and isn't run by PureGym."
  : 'Sessions take place at a gym in Erith. Message on WhatsApp for the exact location and what you need to train there.'

export const erithMembershipQuestion = SHOW_PUREGYM
  ? 'Do I need a PureGym membership?'
  : 'What do I need to train there?'

export const erithMembershipAnswer = SHOW_PUREGYM
  ? 'Yes. To train at PureGym Erith you need a PureGym membership or a day pass.'
  : 'Message on WhatsApp for what you need to train there.'

/** Empty when SHOW_PUREGYM is false. */
export const gymTrainingVenueNote = SHOW_PUREGYM
  ? 'Gym personal training, including strength and fat-loss work, is at PureGym Erith.'
  : ''

export const smallGroupPriceLine = 'Small groups (3+): from £90 per session for the whole group'

export const priceSummary =
  `A single 60-minute 1-to-1 session is £50. A block of 5 is £200 (£40 each), to be used within 6 weeks. A block of 10 is £380, to be used within 12 weeks. A 2-to-1 session is £70 per hour. ${smallGroupPriceLine}.`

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
    period: 'per session for the whole group',
    description: 'Small groups (3+): from £90 per session for the whole group. Message on WhatsApp to arrange.',
    features: ['Small groups (3+): from £90 per session for the whole group', 'Message on WhatsApp to arrange'],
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
  { href: '/personal-trainer-erith', label: 'personal trainer in Erith' },
] as const

export const footerAreaLinks = [
  { href: '/boxing-coach-bexley', label: 'Boxing Coach Bexley' },
  { href: '/boxing-coach-belvedere', label: 'Boxing Coach Belvedere' },
  { href: '/personal-trainer-erith', label: 'Personal Trainer Erith' },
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
    name: 'Small groups (3+)',
    description: 'Small groups (3+): from £90 per session for the whole group',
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
      name: 'Personal training and boxing',
      itemListElement: [
        {
          '@type': 'Offer',
          price: '50',
          priceCurrency: 'GBP',
          itemOffered: {
            '@type': 'Service',
            name: 'Strength, fat loss and beginner personal training',
            serviceType: 'Personal training',
            areaServed: { '@type': 'City', name: 'Erith' },
          },
        },
        ...sessionOffers.map((offer) => ({
          ...offer,
          itemOffered: {
            '@type': 'Service',
            name: offer.name,
            serviceType: 'Boxing coaching',
            areaServed: [
              { '@type': 'City', name: 'Belvedere' },
              { '@type': 'AdministrativeArea', name: 'Bexley' },
            ],
          },
        })),
      ],
    },
  }
}
