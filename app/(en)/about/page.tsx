import type { Metadata } from 'next'

import { AboutView } from '@/components/views/about-view'
import { languageAlternates } from '@/lib/i18n'

const description =
  'The coach behind AS Boxing & Fitness: 3x London Champion and active competitor, coaching 1-to-1 at Belvedere Boxing Club, Belvedere, English and Polish.'

export const metadata: Metadata = {
  title: 'About Your Boxing Coach',
  description,
  alternates: languageAlternates('en', '/about'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/about',
    title: 'About Your Boxing Coach | AS Boxing & Fitness',
    description:
      'The coach behind AS Boxing & Fitness: 3x London Champion and active competitor, coaching 1-to-1 at Belvedere Boxing Club.',
  },
}

export default function Page() {
  return <AboutView />
}
