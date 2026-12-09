import type { Metadata } from 'next'

import { ErithView } from '@/components/views/erith-view'
import { languageAlternates } from '@/lib/i18n'

const title = 'Trener personalny Erith'
const description =
  'Trener personalny w Erith: siła, redukcja tkanki tłuszczowej i początki. Trening na siłowni, z boksem, jeśli chcesz. Od £50. Umów się na WhatsAppie.'

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates('pl', '/personal-trainer-erith'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/pl/personal-trainer-erith',
    title: `${title} | AS Boxing & Fitness`,
    description: 'Trener personalny w Erith: siła, redukcja tkanki tłuszczowej i początki. Trening na siłowni, z boksem, jeśli chcesz. Od £50.',
  },
}

export default function Page() {
  return <ErithView locale="pl" />
}
