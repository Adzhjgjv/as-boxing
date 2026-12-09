import type { Metadata } from 'next'

import { ContactView } from '@/components/views/contact-view'
import { languageAlternates } from '@/lib/i18n'

const title = 'Kontakt i rezerwacja treningu'
const description =
  'Umów trening personalny z boksem w AS Boxing & Fitness, Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. WhatsApp albo telefon 07946 497738.'

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates('pl', '/contact'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/pl/contact',
    title: `${title} | AS Boxing & Fitness`,
    description,
  },
}

export default function Page() {
  return <ContactView locale="pl" />
}
