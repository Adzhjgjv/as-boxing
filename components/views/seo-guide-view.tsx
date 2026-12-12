import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check, ChevronRight, MapPin, MessageCircle } from 'lucide-react'

import { EnquiryForm } from '@/components/enquiry-form'
import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { Pricing } from '@/components/pricing'
import { RichText } from '@/components/rich-text'
import { getTrainingPackages, groupPriceLabel } from '@/content/packages'
import { polishSessionOffers } from '@/content/pl/business-schema'
import { areaPageLinksPl, servicesInAreaPl } from '@/content/pl/shared'
import { getSeoChrome } from '@/content/seo-chrome'
import { getSeoPage } from '@/content/seo'
import { absoluteUrl, localizedPath, type Locale } from '@/lib/i18n'
import { serializeJsonLd } from '@/lib/json-ld'
import { areaPageLinks, areaServed, businessId, pageLocalRole, servicesInArea, sessionOffers } from '@/lib/local-seo'
import { isTurnstileEnabled } from '@/lib/turnstile'
import { createWhatsAppLink, getBookingMessages } from '@/lib/whatsapp'

export function SeoGuideView({ locale = 'en', slug }: { locale?: Locale; slug: string }) {
  const page = getSeoPage(locale, slug)
  if (!page) notFound()

  const chrome = getSeoChrome(locale)
  const pageUrl = absoluteUrl(locale, `/${page.slug}`)
  const homeUrl = absoluteUrl(locale, '/')
  const guidesUrl = absoluteUrl(locale, '/boxing-guides')
  const bookingLink = createWhatsAppLink(getBookingMessages(locale).firstSession)
  const relatedPages = page.related.map((relatedSlug) => getSeoPage(locale, relatedSlug)).filter((item) => item != null)
  const localRole = pageLocalRole(page)
  const isMoneyPage = page.kind === 'service'
  const crumbLabel = page.slug === 'boxing-coaching-prices' ? chrome.servicesCrumb : page.h1
  const pageText = [page.standfirst, ...page.sections.map((section) => section.body), ...page.faqs.map((faq) => faq.answer)].join(' ')
  const areaLinks = locale === 'pl' ? areaPageLinksPl : areaPageLinks
  const serviceLinks = locale === 'pl' ? servicesInAreaPl : servicesInArea
  const localLinks = (localRole === 'area' ? serviceLinks : areaLinks).filter(
    (link) => link.href !== `/${page.slug}` && !pageText.includes(`(${link.href})`),
  )
  const serviceArea = page.slug === 'boxing-coach-bexley' ? [{ '@type': 'AdministrativeArea', name: 'Bexley' }] : areaServed
  const offers = locale === 'pl' ? polishSessionOffers() : sessionOffers
  const packages = getTrainingPackages(locale)
  const inLanguage = locale === 'pl' ? { inLanguage: 'pl' } : {}
  const contentSchema =
    page.kind === 'service'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${pageUrl}#service`,
          name: page.h1,
          description: page.description,
          serviceType: locale === 'pl' ? 'Trening personalny z boksem' : 'Boxing personal training',
          url: pageUrl,
          provider: { '@id': businessId },
          areaServed: serviceArea,
          offers,
          ...inLanguage,
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'Article',
          '@id': `${pageUrl}#article`,
          headline: page.h1,
          description: page.description,
          mainEntityOfPage: pageUrl,
          datePublished: '2026-10-07',
          dateModified: '2026-10-07',
          author: { '@type': 'Organization', name: 'AS Boxing & Fitness', url: 'https://www.asboxingfitness.com/' },
          publisher: { '@id': businessId },
          image: 'https://www.asboxingfitness.com/image.webp',
          ...inLanguage,
        }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: isMoneyPage
      ? [
          { '@type': 'ListItem', position: 1, name: chrome.home, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: crumbLabel, item: pageUrl },
        ]
      : [
          { '@type': 'ListItem', position: 1, name: chrome.home, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: chrome.guides, item: guidesUrl },
          { '@type': 'ListItem', position: 3, name: page.h1, item: pageUrl },
        ],
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...inLanguage,
    mainEntity: page.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, contentSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, faqSchema) }} />
      <Navbar locale={locale} />

      <section className="relative overflow-hidden border-b border-border pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(173,22,37,0.27),transparent_43%),linear-gradient(to_bottom,rgba(0,0,0,0.12),rgba(0,0,0,0.74))]" />
        <div className="relative mx-auto max-w-5xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <nav aria-label={chrome.breadcrumb} className="mb-7 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <Link href={localizedPath(locale, '/')} className="transition-colors hover:text-primary">{chrome.home}</Link>
            {isMoneyPage ? (
              <>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="text-primary">{crumbLabel}</span>
              </>
            ) : (
              <>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <Link href={localizedPath(locale, '/boxing-guides')} className="transition-colors hover:text-primary">{chrome.guides}</Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="text-primary">{page.category}</span>
              </>
            )}
          </nav>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {chrome.location}
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
            {page.h1}
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">{page.standfirst}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {chrome.askFirst}
            </a>
            <Link href={localizedPath(locale, '/boxing-coaching-prices')} className="inline-flex min-h-14 items-center justify-center border border-border px-6 py-4 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary">
              {chrome.viewPrices}
            </Link>
          </div>
        </div>
      </section>

      <article className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:px-8">
          <div className="space-y-12">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{page.category}</p>
                <h2 className="mt-3 text-3xl font-bold uppercase tracking-tight sm:text-4xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{section.heading}</h2>
                <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg"><RichText text={section.body} locale={locale} /></p>
              </section>
            ))}

            <section className="border-y border-border bg-secondary/20 py-10 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{chrome.keyPoints}</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {page.takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex gap-3 leading-7 text-muted-foreground">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </section>

            {page.slug === 'boxing-coach-bexley' || page.slug === 'one-to-one-boxing-coaching' || page.slug === 'boxing-for-beginners-belvedere' ? (
              <EnquiryForm locale={locale} turnstile={isTurnstileEnabled()} />
            ) : null}

            <section id="faq">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{chrome.questions}</p>
              <h2 className="mt-3 text-3xl font-bold uppercase tracking-tight sm:text-4xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{chrome.beforeBook}</h2>
              <div className="mt-7 divide-y divide-border border-y border-border">
                {page.faqs.map((faq) => (
                  <div key={faq.question} className="py-5">
                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                    <p className="max-w-3xl pt-3 leading-7 text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {localLinks.length > 0 ? (
              <section>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{localRole === 'area' ? chrome.atThisBase : chrome.nearby}</p>
                <h2 className="mt-3 text-3xl font-bold uppercase tracking-tight sm:text-4xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
                  {localRole === 'area' ? chrome.servicesHere : chrome.alsoServe}
                </h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {localLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={localizedPath(locale, link.href)} className="inline-flex font-semibold leading-7 text-foreground underline decoration-primary/60 underline-offset-4 transition-colors hover:text-primary">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="border border-border bg-card p-6 lg:sticky lg:top-32">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{chrome.privateCoaching}</p>
            <h2 className="mt-3 text-3xl font-bold uppercase leading-none" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{chrome.trainWith}</h2>
            <p className="mt-4 leading-7 text-muted-foreground">{chrome.aside}</p>
            <dl className="mt-6 space-y-3 border-y border-border py-5 text-sm">
              {packages.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-4">
                  <dt className="text-muted-foreground">{item.name}</dt>
                  <dd className="text-right font-semibold">{item.id === 'group' ? groupPriceLabel(locale) : item.price}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{chrome.blockNote}</p>
            <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {chrome.message}
            </a>
          </aside>
        </div>
      </article>

      {relatedPages.length > 0 ? (
        <section className="border-t border-border bg-secondary/20 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{chrome.continue}</p>
            <h2 className="mt-3 text-3xl font-bold uppercase tracking-tight sm:text-4xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{chrome.related}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {relatedPages.map((relatedPage) => (
                <Link key={relatedPage.slug} href={localizedPath(locale, `/${relatedPage.slug}`)} className="group border border-border bg-card p-6 transition-colors hover:border-primary">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{relatedPage.category}</p>
                  <h3 className="mt-3 text-xl font-bold uppercase leading-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{relatedPage.h1}</h3>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-primary">{chrome.readGuide} <ChevronRight className="h-4 w-4" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.slug === 'boxing-coaching-prices' || page.slug === 'boxing-coach-bexley' ? <Pricing locale={locale} /> : null}

      <Footer locale={locale} />
      <MobileBooking locale={locale} />
    </main>
  )
}
