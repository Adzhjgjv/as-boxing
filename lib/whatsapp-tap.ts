const WHATSAPP_HOSTS = new Set(['wa.me', 'www.wa.me', 'api.whatsapp.com'])

export function isWhatsAppHref(href: string): boolean {
  try {
    const url = new URL(href)
    return WHATSAPP_HOSTS.has(url.hostname.toLowerCase())
  } catch {
    return false
  }
}

export function pagePath(pathname: string): string {
  if (!pathname) return '/'
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1)
  return pathname
}

export function siteLang(htmlLang: string | null | undefined, pathname: string): 'en' | 'pl' {
  if ((htmlLang ?? '').toLowerCase().startsWith('pl')) return 'pl'
  if (pathname === '/pl' || pathname.startsWith('/pl/')) return 'pl'
  return 'en'
}

export function whatsAppTapLocationFrom(flags: {
  marked: string | null
  inFaq: boolean
  inFooter: boolean
  inNav: boolean
}): string {
  const marked = flags.marked?.trim()
  if (marked) return marked
  if (flags.inFaq) return 'FAQ'
  if (flags.inFooter) return 'footer'
  if (flags.inNav) return 'header'
  return 'inline'
}

export function whatsAppTapLocation(anchor: Element): string {
  return whatsAppTapLocationFrom({
    marked: anchor.closest('[data-wa-location]')?.getAttribute('data-wa-location') ?? null,
    inFaq: Boolean(anchor.closest('#faq')),
    inFooter: Boolean(anchor.closest('footer')),
    inNav: Boolean(anchor.closest('nav')),
  })
}
