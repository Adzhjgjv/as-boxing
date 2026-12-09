import type { Metadata } from 'next'

import { SeoGuideView } from '@/components/views/seo-guide-view'
import { getSeoPage } from '@/content/seo'
import { languageAlternates } from '@/lib/i18n'
import { seoPages } from '@/lib/seo-pages'
import { shareImage } from '@/lib/share-image'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return seoPages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = getSeoPage('en', slug)
  if (!page) return {}

  const url = `https://www.asboxingfitness.com/${page.slug}`
  return {
    title: page.title,
    description: page.description,
    alternates: languageAlternates('en', `/${page.slug}`),
    openGraph: {
      type: 'article',
      url,
      title: page.title,
      description: page.description,
      images: [shareImage],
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
  return <SeoGuideView slug={slug} />
}
