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
    name: 'Pojedynczy trening',
    price: '£50',
    period: 'trening 1 na 1, 60 minut',
    description: 'Godzina ze mną. Prosty sposób, żeby zacząć.',
    features: [
      'Trening 1 na 1, 60 minut',
      'Termin umawiamy indywidualnie',
      'Możesz zacząć od zera',
      'Sparing nie jest wymagany',
    ],
    cta: 'Umów trening',
  },
  {
    id: 'block5',
    name: 'Pakiet 5 treningów',
    price: '£200',
    period: '£40 za trening',
    description: 'Pięć treningów 1 na 1 po 60 minut. Wykorzystaj pakiet w ciągu 6 tygodni.',
    features: [
      '5 × trening 1 na 1, 60 minut',
      '£40 za trening',
      'Do wykorzystania w 6 tygodni',
      '£50 taniej niż pięć pojedynczych treningów',
    ],
    cta: 'Umów pakiet 5 treningów',
  },
  {
    id: 'block10',
    name: 'Pakiet 10 treningów',
    price: '£380',
    period: '10 treningów',
    description: 'Dziesięć treningów 1 na 1 po 60 minut. Wykorzystaj pakiet w ciągu 12 tygodni.',
    features: [
      '10 × trening 1 na 1, 60 minut',
      'Do wykorzystania w 12 tygodni',
      '£120 taniej niż dziesięć pojedynczych treningów',
    ],
    cta: 'Umów pakiet 10 treningów',
  },
  {
    id: 'two',
    name: 'Trening 2 na 1',
    price: '£70',
    period: 'za godzinę',
    description: 'Dwie osoby trenują razem.',
    features: ['£70 za godzinę', 'Dwie osoby trenują razem', 'Termin umawiamy indywidualnie'],
    cta: 'Umów 2 na 1',
  },
  {
    id: 'group',
    name: 'Małe grupy (3+)',
    price: 'od £90',
    period: 'za trening dla całej grupy',
    description: 'Małe grupy (3+): od £90 za trening dla całej grupy. Napisz do mnie, żeby ustalić termin.',
    features: ['Małe grupy (3+): od £90 za trening dla całej grupy', 'Napisz do mnie, żeby ustalić termin'],
    cta: 'Zapytaj o małą grupę',
  },
]

export function getTrainingPackages(locale: Locale): readonly TrainingPackageCopy[] {
  return locale === 'pl' ? trainingPackagesPl : trainingPackages
}

export function groupPriceLabel(locale: Locale) {
  return locale === 'pl' ? 'od £90 za trening dla całej grupy' : 'from £90 per session for the whole group'
}
