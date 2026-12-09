import type { Metadata } from 'next'

import { SeoGuideView } from '@/components/views/seo-guide-view'
import { getSeoPage } from '@/content/seo'
import { languageAlternates } from '@/lib/i18n'
import { seoPages } from '@/lib/seo-pages'
import { shareImagePl } from '@/lib/share-image'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return seoPages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = getSeoPage('pl', slug)
  if (!page) return {}

  const url = `https://www.asboxingfitness.com/pl/${page.slug}`
  return {
    title: page.title,
    description: page.description,
    alternates: languageAlternates('pl', `/${page.slug}`),
    openGraph: {
      type: 'article',
      url,
      title: page.title,
      description: page.description,
      images: [shareImagePl],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: ['/image.webp'],
    },
  }
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  return <SeoGuideView locale="pl" slug={slug} />
}
