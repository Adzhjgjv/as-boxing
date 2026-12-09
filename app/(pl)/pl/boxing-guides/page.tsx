import type { Metadata } from 'next'

import { GuidesView } from '@/components/views/guides-view'
import { languageAlternates } from '@/lib/i18n'
import { shareImagePl } from '@/lib/share-image'

const description =
  'Poradniki boksu od AS Boxing & Fitness w Belvedere: start od zera, technika, ceny i odpowiedzi przed pierwszym treningiem.'

export const metadata: Metadata = {
  title: 'Poradniki boksu, wskazówki i trening prywatny',
  description,
  alternates: languageAlternates('pl', '/boxing-guides'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/pl/boxing-guides',
    title: 'Poradniki boksu i trening prywatny | AS Boxing & Fitness',
    description: 'Poradniki boksu z Belvedere: start od zera, technika i trening 1 na 1.',
    images: [shareImagePl],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Poradniki boksu i trening prywatny | AS Boxing & Fitness',
    description: 'Poradniki boksu z Belvedere: start od zera, technika i trening 1 na 1.',
    images: ['/image.webp'],
  },
}

export default function Page() {
  return <GuidesView locale="pl" />
}
