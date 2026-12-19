import type { Metadata } from 'next'

import { TermsView } from '@/components/views/terms-view'
import { getTermsNotice } from '@/content/terms'
import { languageAlternates } from '@/lib/i18n'
import { shareImage } from '@/lib/share-image'

const copy = getTermsNotice('en')

export const metadata: Metadata = {
  title: copy.title,
  description: copy.metaDescription,
  alternates: languageAlternates('en', '/terms'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/terms',
    title: `${copy.title} | AS Boxing & Fitness`,
    description: copy.metaDescription,
    images: [shareImage],
  },
}

export default function Page() {
  return <TermsView locale="en" />
}
