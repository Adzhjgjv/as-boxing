import type { Metadata } from 'next'

import { BelvedereView } from '@/components/views/belvedere-view'
import { languageAlternates } from '@/lib/i18n'
import { shareImagePl } from '@/lib/share-image'

const title = 'Trener boksu Belvedere'
const description =
  'Prywatny trening boksu 1 na 1 w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA, z 3-krotnym mistrzem Londynu i aktywnym zawodnikiem. Od £50.'

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates('pl', '/boxing-coach-belvedere'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/pl/boxing-coach-belvedere',
    title: `${title} | AS Boxing & Fitness`,
    description,
    images: [shareImagePl],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | AS Boxing & Fitness`,
    description: 'Prywatny trening boksu 1 na 1 w Belvedere Boxing Club w Belvedere, z 3-krotnym mistrzem Londynu. Od £50.',
    images: ['/image.webp'],
  },
}

export default function Page() {
  return <BelvedereView locale="pl" />
}
