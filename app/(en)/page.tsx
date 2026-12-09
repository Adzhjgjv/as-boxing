import type { Metadata } from 'next'

import { HomeView } from '@/components/views/home-view'
import { languageAlternates } from '@/lib/i18n'

const homepageTitle = 'Personal Trainer Bexley | AS Boxing & Fitness'
const description =
  'Personal trainer for Bexley: strength, fat loss and beginner sessions at a gym in Erith, and boxing at Belvedere Boxing Club. From £50. Book on WhatsApp.'

export const metadata: Metadata = {
  title: { absolute: homepageTitle },
  description,
  alternates: languageAlternates('en', '/'),
  openGraph: {
    title: homepageTitle,
    description,
  },
  twitter: {
    title: homepageTitle,
    description,
  },
}

export default function Page() {
  return <HomeView />
}
