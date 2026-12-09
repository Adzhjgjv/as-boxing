import type { SeoPage } from '@/lib/seo-pages'
import { seoPages } from '@/lib/seo-pages'
import { plSeoPart1 } from '@/content/pl/seo-part1'
import { plSeoPart2 } from '@/content/pl/seo-part2'

const plFields = { ...plSeoPart1, ...plSeoPart2 }

export const plSeoPages: SeoPage[] = seoPages.map((page) => {
  const translated = plFields[page.slug]
  if (!translated) {
    throw new Error(`Missing Polish SEO page: ${page.slug}`)
  }
  return {
    slug: page.slug,
    kind: page.kind,
    related: page.related,
    ...translated,
  }
})

export const plSeoPageBySlug = Object.fromEntries(plSeoPages.map((page) => [page.slug, page])) as Record<string, SeoPage>

const englishSlugs = new Set(seoPages.map((page) => page.slug))
for (const slug of Object.keys(plFields)) {
  if (!englishSlugs.has(slug)) {
    throw new Error(`Polish SEO page has no English route: ${slug}`)
  }
}
