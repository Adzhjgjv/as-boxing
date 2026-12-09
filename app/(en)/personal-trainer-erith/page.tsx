import type { Metadata } from 'next'

import { ErithView } from '@/components/views/erith-view'
import { languageAlternates } from '@/lib/i18n'

const description =
  'Personal trainer in Erith for strength, fat loss and beginners. Gym sessions, with boxing added if you want it. From £50. Book on WhatsApp.'

export const metadata: Metadata = {
  title: 'Personal Trainer Erith',
  description,
  alternates: languageAlternates('en', '/personal-trainer-erith'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/personal-trainer-erith',
    title: 'Personal Trainer Erith | AS Boxing & Fitness',
    description:
      'Personal trainer in Erith for strength, fat loss and beginners. Gym sessions, with boxing added if you want it. From £50.',
  },
}

export default function Page() {
  return <ErithView />
}
