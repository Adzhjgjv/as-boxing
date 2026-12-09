import { plSeoPageBySlug, plSeoPages } from '@/content/pl/seo-pages'
import type { Locale } from '@/lib/i18n'
import { seoPageBySlug, seoPages, type SeoPage } from '@/lib/seo-pages'

export function getSeoPages(locale: Locale): SeoPage[] {
  return locale === 'pl' ? plSeoPages : seoPages
}

export function getSeoPage(locale: Locale, slug: string): SeoPage | undefined {
  return locale === 'pl' ? plSeoPageBySlug[slug] : seoPageBySlug[slug]
}
