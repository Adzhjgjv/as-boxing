'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

import { localizedPath, type Locale } from '@/lib/i18n'

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname() || '/'
  const [hash, setHash] = useState('')

  useEffect(() => {
    setHash(window.location.hash)
  }, [pathname])

  const enHref = `${localizedPath('en', pathname)}${hash}`
  const plHref = `${localizedPath('pl', pathname)}${hash}`
  const label = locale === 'pl' ? 'Język' : 'Language'

  return (
    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" aria-label={label}>
      <a
        href={enHref}
        hrefLang="en-GB"
        lang="en-GB"
        aria-current={locale === 'en' ? 'page' : undefined}
        className={locale === 'en' ? 'text-primary' : 'text-muted-foreground transition-colors hover:text-primary'}
      >
        EN
      </a>
      <span className="text-muted-foreground" aria-hidden="true">
        |
      </span>
      <a
        href={plHref}
        hrefLang="pl"
        lang="pl"
        aria-current={locale === 'pl' ? 'page' : undefined}
        className={locale === 'pl' ? 'text-primary' : 'text-muted-foreground transition-colors hover:text-primary'}
      >
        PL
      </a>
    </div>
  )
}
