import type { Metadata } from 'next'

import { AboutView } from '@/components/views/about-view'
import { languageAlternates } from '@/lib/i18n'

const title = 'O trenerze boksu'
const description =
  'AS Boxing & Fitness: trening boksu 1 na 1 w Belvedere Boxing Club. 3-krotny mistrz Londynu, aktywny zawodnik. Po angielsku i po polsku.'

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates('pl', '/about'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/pl/about',
    title: `${title} | AS Boxing & Fitness`,
    description: 'AS Boxing & Fitness: trening boksu 1 na 1 w Belvedere Boxing Club. 3-krotny mistrz Londynu, aktywny zawodnik.',
  },
}

export default function Page() {
  return <AboutView locale="pl" />
}
