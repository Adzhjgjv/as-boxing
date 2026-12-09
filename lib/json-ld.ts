import type { Locale } from '@/lib/i18n'

function stripPureGymValue(value: string) {
  // Locative, so "w PureGym Erith" stays a normal sentence: "w siłowni w Erith".
  return value.replaceAll('PureGym Erith', 'siłowni w Erith').replaceAll('PureGym', 'siłowni')
}

function walk(value: unknown): unknown {
  if (typeof value === 'string') return stripPureGymValue(value)
  if (Array.isArray(value)) return value.map((item) => walk(item))
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, walk(item)]))
  }
  return value
}

/** Polish schema never names PureGym. Visible copy on the page still can. */
export function serializeJsonLd(locale: Locale, data: unknown) {
  const payload = locale === 'pl' ? walk(data) : data
  const raw = JSON.stringify(payload)
  if (locale === 'pl' && /puregym/i.test(raw)) {
    throw new Error('PureGym leaked into Polish JSON-LD')
  }
  return raw
}
