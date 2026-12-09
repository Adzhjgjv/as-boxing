import type { Locale } from '@/lib/i18n'
import { trainingPackages, type TrainingPackageId } from '@/lib/local-seo'

export type TrainingPackageCopy = {
  id: TrainingPackageId
  name: string
  price: string
  period: string
  description: string
  features: readonly string[]
  cta: string
}

const trainingPackagesPl: readonly TrainingPackageCopy[] = [
  {
    id: 'single',
    name: 'Pojedyncza sesja',
    price: '£50',
    period: 'sesja 1 na 1, 60 minut',
    description: 'Godzina z trenerem. Prosty sposób, żeby zacząć.',
    features: [
      'Sesja 1 na 1, 60 minut',
      'Termin umawiany indywidualnie',
      'Początkujący mile widziani',
      'Sparing nie jest wymagany',
    ],
    cta: 'Umów sesję',
  },
  {
    id: 'block5',
    name: 'Pakiet 5 sesji',
    price: '£200',
    period: '£40 za sesję',
    description: 'Pięć sesji 1 na 1 po 60 minut. Wykorzystaj pakiet w ciągu 6 tygodni.',
    features: [
      '5 × sesja 1 na 1, 60 minut',
      '£40 za sesję',
      'Do wykorzystania w 6 tygodni',
      '£50 taniej niż pięć pojedynczych sesji',
    ],
    cta: 'Umów pakiet 5 sesji',
  },
  {
    id: 'block10',
    name: 'Pakiet 10 sesji',
    price: '£380',
    period: '10 sesji',
    description: 'Dziesięć sesji 1 na 1 po 60 minut. Wykorzystaj pakiet w ciągu 12 tygodni.',
    features: [
      '10 × sesja 1 na 1, 60 minut',
      'Do wykorzystania w 12 tygodni',
      '£120 taniej niż dziesięć pojedynczych sesji',
    ],
    cta: 'Umów pakiet 10 sesji',
  },
  {
    id: 'two',
    name: 'Sesja 2 na 1',
    price: '£70',
    period: 'za godzinę',
    description: 'Dwie osoby trenują razem.',
    features: ['£70 za godzinę', 'Dwie osoby trenują razem', 'Termin umawiany indywidualnie'],
    cta: 'Umów 2 na 1',
  },
  {
    id: 'group',
    name: 'Małe grupy (3+)',
    price: 'od £90',
    period: 'za sesję dla całej grupy',
    description: 'Małe grupy (3+): od £90 za sesję dla całej grupy. Napisz na WhatsAppie, żeby ustalić termin.',
    features: ['Małe grupy (3+): od £90 za sesję dla całej grupy', 'Napisz na WhatsAppie, żeby ustalić termin'],
    cta: 'Zapytaj o małą grupę',
  },
]

export function getTrainingPackages(locale: Locale): readonly TrainingPackageCopy[] {
  return locale === 'pl' ? trainingPackagesPl : trainingPackages
}

export function groupPriceLabel(locale: Locale) {
  return locale === 'pl' ? 'od £90 za sesję dla całej grupy' : 'from £90 per session for the whole group'
}
