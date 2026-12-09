import type { Metadata } from 'next'

import { BelvedereView } from '@/components/views/belvedere-view'
import { languageAlternates } from '@/lib/i18n'
import { shareImage } from '@/lib/share-image'

const description =
  'Private 1-to-1 boxing coaching at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA, with a 3x London Champion and active competitor. From £50.'

export const metadata: Metadata = {
  title: 'Boxing Coach Belvedere',
  description,
  alternates: languageAlternates('en', '/boxing-coach-belvedere'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/boxing-coach-belvedere',
    title: 'Boxing Coach Belvedere | AS Boxing & Fitness',
    description,
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Boxing Coach Belvedere | AS Boxing & Fitness',
    description: 'Private 1-to-1 boxing coaching at Belvedere Boxing Club, Belvedere, with a 3x London Champion. From £50.',
    images: ['/image.webp'],
  },
}

export default function Page() {
  return <BelvedereView />
}
