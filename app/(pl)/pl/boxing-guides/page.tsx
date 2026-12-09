import type { Metadata } from 'next'

import { GuidesView } from '@/components/views/guides-view'
import { languageAlternates } from '@/lib/i18n'
import { shareImagePl } from '@/lib/share-image'

const description =
  'Poradniki boksu dla początkujących, trening prywatny, technika i praktyczne odpowiedzi od AS Boxing & Fitness w Belvedere, Bexley.'

export const metadata: Metadata = {
  title: 'Poradniki boksu, wskazówki i trening prywatny',
  description,
  alternates: languageAlternates('pl', '/boxing-guides'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/pl/boxing-guides',
    title: 'Poradniki boksu i trening prywatny | AS Boxing & Fitness',
    description: 'Jasne poradniki boksu dla początkujących i informacje o prywatnym treningu z Belvedere, Bexley.',
    images: [shareImagePl],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Poradniki boksu i trening prywatny | AS Boxing & Fitness',
    description: 'Jasne poradniki boksu dla początkujących i informacje o prywatnym treningu z Belvedere, Bexley.',
    images: ['/image.webp'],
  },
}

export default function Page() {
  return <GuidesView locale="pl" />
}
