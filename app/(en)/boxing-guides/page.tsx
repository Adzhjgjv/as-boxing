import type { Metadata } from 'next'

import { GuidesView } from '@/components/views/guides-view'
import { languageAlternates } from '@/lib/i18n'
import { shareImage } from '@/lib/share-image'

export const metadata: Metadata = {
  title: 'Boxing Guides, Coaching Advice & Private Training',
  description: 'Beginner boxing guides, private coaching information, technique advice and practical training answers from AS Boxing & Fitness in Belvedere, Bexley.',
  alternates: languageAlternates('en', '/boxing-guides'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/boxing-guides',
    title: 'Boxing Guides & Private Coaching | AS Boxing & Fitness',
    description: 'Clear, beginner-friendly boxing guides and private coaching information from Belvedere, Bexley.',
    images: [{ ...shareImage, alt: 'Boxing in competition' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Boxing Guides & Private Coaching | AS Boxing & Fitness',
    description: 'Clear, beginner-friendly boxing guides and private coaching information from Belvedere, Bexley.',
    images: ['/image.webp'],
  },
}

export default function Page() {
  return <GuidesView />
}
