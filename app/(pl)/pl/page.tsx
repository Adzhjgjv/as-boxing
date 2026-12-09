import type { Metadata } from 'next'

import { HomeView } from '@/components/views/home-view'
import { languageAlternates } from '@/lib/i18n'

const homepageTitle = 'Trener personalny Bexley | AS Boxing & Fitness'
const description =
  'AS Boxing & Fitness: trener personalny w Bexley. Siła, spalanie tłuszczu i start od zera na siłowni w Erith, boks w Belvedere. Od £50. Umów trening na WhatsAppie.'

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
