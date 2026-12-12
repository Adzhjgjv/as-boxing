import type { Metadata } from 'next'

import { PrivacyView } from '@/components/views/privacy-view'
import { getPrivacyNotice } from '@/content/privacy-notice'
import { languageAlternates } from '@/lib/i18n'
import { shareImagePl } from '@/lib/share-image'

const copy = getPrivacyNotice('pl')

export const metadata: Metadata = {
  title: copy.title,
  description: copy.metaDescription,
  alternates: languageAlternates('pl', '/privacy'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/pl/privacy',
    locale: 'pl_PL',
    title: `${copy.title} | AS Boxing & Fitness`,
    description: copy.metaDescription,
    images: [shareImagePl],
  },
}

export default function Page() {
  return <PrivacyView locale="pl" />
}
