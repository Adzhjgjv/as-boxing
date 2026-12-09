import Link from 'next/link'

import { getSiteCopy } from '@/content/site-copy'
import { areaPageLinksPl } from '@/content/pl/shared'
import { localizedPath, type Locale } from '@/lib/i18n'
import { areaPageLinks } from '@/lib/local-seo'

export function AreasServed({ locale = 'en' }: { locale?: Locale }) {
  const copy = getSiteCopy(locale).areas
  const links = locale === 'pl' ? areaPageLinksPl : areaPageLinks
  return (
    <section id="areas" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm">
            {copy.eyebrow}
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-4 mb-6"
            style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
          >
            {copy.title}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {copy.intro}
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {links.map((link) => (
            <li key={link.href} className="border border-border bg-card p-6">
              <Link
                href={localizedPath(locale, link.href)}
                className="text-xl font-bold uppercase tracking-tight hover:text-primary"
                style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
