import type { MetadataRoute } from 'next'

import { getSeoPages } from '@/content/seo'
import { absoluteUrl, languageAlternates, type Locale } from '@/lib/i18n'

function localizedEntries(
  path: string,
  changeFrequency: 'weekly' | 'monthly' | 'yearly',
  priority: number,
): MetadataRoute.Sitemap {
  const languages = languageAlternates('en', path).languages
  return (['en', 'pl'] as const satisfies readonly Locale[]).map((locale) => ({
    url: absoluteUrl(locale, path),
    lastModified: new Date(),
    changeFrequency,
    priority,
    alternates: { languages },
  }))
}

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages = [
    ...localizedEntries('/', 'weekly', 1),
    ...localizedEntries('/boxing-coach-belvedere', 'monthly', 0.9),
    ...localizedEntries('/boxing-guides', 'weekly', 0.8),
    ...localizedEntries('/about', 'monthly', 0.7),
    ...localizedEntries('/contact', 'monthly', 0.7),
    ...localizedEntries('/personal-trainer-erith', 'monthly', 0.8),
    ...localizedEntries('/privacy', 'yearly', 0.3),
    ...localizedEntries('/terms', 'yearly', 0.3),
  ]

  const guidePages = getSeoPages('en').flatMap((page) =>
    localizedEntries(`/${page.slug}`, page.kind === 'service' ? 'monthly' : 'weekly', page.kind === 'service' ? 0.8 : 0.7),
  )

  return [...corePages, ...guidePages]
}
