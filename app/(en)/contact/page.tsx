import type { Metadata } from 'next'

import { ContactView } from '@/components/views/contact-view'
import { languageAlternates } from '@/lib/i18n'

const description =
  'Book boxing personal training with AS Boxing & Fitness, Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. WhatsApp or call 07946 497738.'

export const metadata: Metadata = {
  title: 'Contact and Book a Session',
  description,
  alternates: languageAlternates('en', '/contact'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/contact',
    title: 'Contact and Book a Session | AS Boxing & Fitness',
    description,
  },
}

export default function Page() {
  return <ContactView />
}
