import Link from 'next/link'

import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { getPrivacyNotice } from '@/content/privacy-notice'
import { absoluteUrl, localizedPath, type Locale } from '@/lib/i18n'
import { serializeJsonLd } from '@/lib/json-ld'
import { businessAddressLine, businessEmail, businessPhoneDisplay, businessPhoneTel } from '@/lib/local-seo'

export function PrivacyView({ locale = 'en' }: { locale?: Locale }) {
  const copy = getPrivacyNotice(locale)
  const pageUrl = absoluteUrl(locale, '/privacy')
  const homeUrl = absoluteUrl(locale, '/')
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: copy.title,
    description: copy.metaDescription,
    inLanguage: locale === 'pl' ? 'pl' : 'en-GB',
    isPartOf: {
      '@type': 'WebSite',
      name: 'AS Boxing & Fitness',
      url: 'https://www.asboxingfitness.com/',
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: copy.home, item: homeUrl },
        { '@type': 'ListItem', position: 2, name: copy.crumb, item: pageUrl },
      ],
    },
  }

  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, schema) }} />
      <Navbar locale={locale} />
      <article className="mx-auto max-w-3xl px-4 pb-20 pt-36 sm:px-6 sm:pt-44">
        <nav aria-label={locale === 'pl' ? 'Ścieżka nawigacji' : 'Breadcrumb'} className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <Link href={localizedPath(locale, '/')} className="hover:text-primary">{copy.home}</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span className="text-primary">{copy.crumb}</span>
        </nav>
        <h1 className="text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          {copy.title}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          {copy.updatedLabel}: {copy.updated}
        </p>
        <p className="mt-7 text-base leading-7 text-muted-foreground sm:text-lg">{copy.intro}</p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.controllerHeading}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.controllerBody}</p>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.contactIntro}</p>
        <ul className="mt-3 space-y-2 leading-7 text-muted-foreground">
          <li>
            <a href={`mailto:${businessEmail}`} className="underline decoration-primary/60 underline-offset-4 hover:text-primary">{businessEmail}</a>
          </li>
          <li>
            <a href={`tel:${businessPhoneTel}`} className="underline decoration-primary/60 underline-offset-4 hover:text-primary">{businessPhoneDisplay}</a>
          </li>
          <li>{businessAddressLine}</li>
        </ul>

        <Section heading={copy.collectHeading} paragraphs={copy.collect} />
        <Section heading={copy.whyHeading} paragraphs={copy.why} />
        <Section heading={copy.keepHeading} paragraphs={copy.keep} />

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.processorsHeading}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.processorsIntro}</p>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-muted-foreground">
          {copy.processors.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.processorsAfter}</p>

        <Section heading={copy.cookiesHeading} paragraphs={copy.cookies} />
        <Section heading={copy.rightsHeading} paragraphs={copy.rights} />

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.complaintHeading}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.complaintBody}</p>
        <ul className="mt-3 space-y-2 leading-7 text-muted-foreground">
          <li>
            <a href="https://ico.org.uk/make-a-complaint/" className="underline decoration-primary/60 underline-offset-4 hover:text-primary" target="_blank" rel="noopener noreferrer">
              ico.org.uk/make-a-complaint
            </a>
          </li>
          <li>
            <a href="tel:+443031231113" className="underline decoration-primary/60 underline-offset-4 hover:text-primary">0303 123 1113</a>
          </li>
        </ul>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.changesHeading}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.changes}</p>
      </article>
      <Footer locale={locale} />
      <MobileBooking locale={locale} />
    </main>
  )
}

function Section({ heading, paragraphs }: { heading: string; paragraphs: string[] }) {
  return (
    <>
      <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{heading}</h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-4 leading-7 text-muted-foreground">{paragraph}</p>
      ))}
    </>
  )
}
