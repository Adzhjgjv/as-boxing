import type { Metadata } from 'next'

import { HomeView } from '@/components/views/home-view'
import { languageAlternates } from '@/lib/i18n'

const homepageTitle = 'Trener personalny Bexley | AS Boxing & Fitness'
const description =
  'Trener personalny w Bexley: siła, redukcja tkanki tłuszczowej i sesje dla początkujących na siłowni w Erith oraz boks w Belvedere Boxing Club. Od £50. Umów się na WhatsAppie.'

export const metadata: Metadata = {
  title: { absolute: homepageTitle },
  description,
  alternates: languageAlternates('pl', '/'),
  openGraph: {
    title: homepageTitle,
    description,
    url: 'https://www.asboxingfitness.com/pl',
  },
  twitter: {
    title: homepageTitle,
    description,
  },
}

export default function Page() {
  return <HomeView locale="pl" />
}
