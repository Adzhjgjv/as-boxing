import type { Metadata } from 'next'

import { PrivacyView } from '@/components/views/privacy-view'
import { getPrivacyNotice } from '@/content/privacy-notice'
import { languageAlternates } from '@/lib/i18n'
import { shareImage } from '@/lib/share-image'

const copy = getPrivacyNotice('en')

export const metadata: Metadata = {
  title: copy.title,
  description: copy.metaDescription,
  alternates: languageAlternates('en', '/privacy'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/privacy',
    title: `${copy.title} | AS Boxing & Fitness`,
    description: copy.metaDescription,
    images: [shareImage],
  },
}

export default function Page() {
  return <PrivacyView locale="en" />
}
