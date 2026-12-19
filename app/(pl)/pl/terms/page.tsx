import type { Metadata } from 'next'

import { TermsView } from '@/components/views/terms-view'
import { getTermsNotice } from '@/content/terms'
import { languageAlternates } from '@/lib/i18n'
import { shareImagePl } from '@/lib/share-image'

const copy = getTermsNotice('pl')

export const metadata: Metadata = {
  title: copy.title,
  description: copy.metaDescription,
  alternates: languageAlternates('pl', '/terms'),
  openGraph: {
    type: 'website',
    url: 'https://www.asboxingfitness.com/pl/terms',
    locale: 'pl_PL',
    title: `${copy.title} | AS Boxing & Fitness`,
    description: copy.metaDescription,
    images: [shareImagePl],
  },
}

export default function Page() {
  return <TermsView locale="pl" />
}
