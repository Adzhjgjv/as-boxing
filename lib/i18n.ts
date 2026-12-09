export const locales = ['en', 'pl'] as const
export type Locale = (typeof locales)[number]

export const SITE_ORIGIN = 'https://www.asboxingfitness.com'

/** Path without a locale prefix or hash. English pages stay at the site root. */
export function unlocalizedPath(pathname: string): string {
  const path = pathname.split('#')[0] || '/'
  if (path === '/pl' || path === '/pl/') return '/'
  if (path.startsWith('/pl/')) {
    const rest = path.slice(3)
    return rest === '' ? '/' : rest
  }
  return path.startsWith('/') ? path : `/${path}`
}

/** Localize an internal path. Hash-only and external links are left unchanged. */
export function localizedPath(locale: Locale, path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  const hashIndex = path.indexOf('#')
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : ''
  const bare = hashIndex >= 0 ? path.slice(0, hashIndex) : path
  const unlocalized = unlocalizedPath(bare || '/')
  const prefixed = locale === 'en' ? unlocalized : unlocalized === '/' ? '/pl' : `/pl${unlocalized}`
  return `${prefixed}${hash}`
}

export function absoluteUrl(locale: Locale, path: string): string {
  const localized = localizedPath(locale, path.split('#')[0] || '/')
  return localized === '/' ? SITE_ORIGIN : `${SITE_ORIGIN}${localized}`
}

export function languageAlternates(locale: Locale, path: string) {
  const en = absoluteUrl('en', path)
  const pl = absoluteUrl('pl', path)
  return {
    canonical: locale === 'en' ? en : pl,
    languages: {
      'en-GB': en,
      pl,
      'x-default': en,
    },
  }
}
