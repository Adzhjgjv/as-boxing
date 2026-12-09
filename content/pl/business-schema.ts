import { sessionOffers, professionalServiceSchema } from '@/lib/local-seo'

const plPricesUrl = 'https://www.asboxingfitness.com/pl/boxing-coaching-prices'

const offerNames = [
  'Pojedyncza sesja 1 na 1, 60 minut',
  'Pakiet 5 sesji (do wykorzystania w 6 tygodni)',
  'Pakiet 10 sesji (do wykorzystania w 12 tygodni)',
  'Sesja 2 na 1 (za godzinę)',
  'Małe grupy (3+)',
]

export function polishSessionOffers() {
  return sessionOffers.map((offer, index) => ({
    ...offer,
    name: offerNames[index] ?? offer.name,
    url: plPricesUrl,
    ...(offer.description ? { description: 'Małe grupy (3+): od £90 za sesję dla całej grupy' } : {}),
  }))
}

export function polishProfessionalServiceSchema() {
  const schema = professionalServiceSchema()
  const offers = polishSessionOffers()
  return {
    ...schema,
    inLanguage: 'pl',
    description:
      'AS Boxing & Fitness prowadzi indywidualny trening boksu w Belvedere Boxing Club w Belvedere, dla osób z Bexley, Erith i Belvedere.',
    hasOfferCatalog: {
      ...schema.hasOfferCatalog,
      name: 'Trening personalny i boks',
      itemListElement: [
        {
          '@type': 'Offer',
          price: '50',
          priceCurrency: 'GBP',
          itemOffered: {
            '@type': 'Service',
            name: 'Trening personalny: siła, redukcja tkanki tłuszczowej i początki',
            serviceType: 'Trening personalny',
            areaServed: { '@type': 'City', name: 'Erith' },
          },
        },
        ...offers.map((offer) => ({
          ...offer,
          itemOffered: {
            '@type': 'Service',
            name: offer.name,
            serviceType: 'Trening boksu',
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
