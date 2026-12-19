import Link from 'next/link'

import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { getTermsNotice } from '@/content/terms'
import { absoluteUrl, localizedPath, type Locale } from '@/lib/i18n'
import { serializeJsonLd } from '@/lib/json-ld'
import { businessAddressLine, businessEmail, businessPhoneDisplay, businessPhoneTel } from '@/lib/local-seo'

export function TermsView({ locale = 'en' }: { locale?: Locale }) {
  const copy = getTermsNotice(locale)
  const pageUrl = absoluteUrl(locale, '/terms')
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

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.aboutHeading}</h2>
        {copy.about.map((paragraph) => (
          <p key={paragraph} className="mt-4 leading-7 text-muted-foreground">{paragraph}</p>
        ))}
        <p className="mt-4 leading-7 text-muted-foreground">{copy.contactIntro}</p>
        <ul className="mt-3 space-y-2 leading-7 text-muted-foreground">
          <li>
            <a href={`mailto:${businessEmail}`} className="underline decoration-primary/60 underline-offset-4 hover:text-primary">{businessEmail}</a>
          </li>
          <li>
            <a href={`tel:${businessPhoneTel}`} className="underline decoration-primary/60 underline-offset-4 hover:text-primary">{businessPhoneDisplay}</a>
          </li>
          <li>
            <Link href={localizedPath(locale, '/contact')} className="underline decoration-primary/60 underline-offset-4 hover:text-primary">{copy.contactPageLabel}</Link>
          </li>
          <li>{businessAddressLine}</li>
          <li>{copy.gymVenue}</li>
        </ul>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.pricesHeading}</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-muted-foreground">
          {copy.prices.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.pricesAfter}</p>

        <Section heading={copy.cancelHeading} paragraphs={copy.cancel} />
        <Section heading={copy.paymentHeading} paragraphs={copy.payment} />
        <Section heading={copy.healthHeading} paragraphs={copy.health} />
        <Section heading={copy.responsibilityHeading} paragraphs={copy.responsibility} />

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.changesHeading}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.changes}</p>
        <p className="mt-4 leading-7 text-muted-foreground">
          {copy.questions}{' '}
          <a href={`mailto:${businessEmail}`} className="underline decoration-primary/60 underline-offset-4 hover:text-primary">{businessEmail}</a>
          {' '}{copy.questionsOr}{' '}
          <a href={`tel:${businessPhoneTel}`} className="underline decoration-primary/60 underline-offset-4 hover:text-primary">{businessPhoneDisplay}</a>.
        </p>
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
