import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

import { AreasServed } from '@/components/areas-served'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { absoluteUrl, localizedPath, type Locale } from '@/lib/i18n'
import { serializeJsonLd } from '@/lib/json-ld'
import { businessAddressLine, businessId, businessName, businessPhoneDisplay } from '@/lib/local-seo'
import { isTurnstileEnabled } from '@/lib/turnstile'
import { createWhatsAppLink, getBookingMessages } from '@/lib/whatsapp'

export function ContactView({ locale = 'en' }: { locale?: Locale }) {
  const pl = locale === 'pl'
  const pageUrl = absoluteUrl(locale, '/contact')
  const homeUrl = absoluteUrl(locale, '/')
  const copy = pl
    ? {
        home: 'Strona główna',
        crumb: 'Kontakt',
        h1: `Kontakt ${businessName}`,
        introBefore: `Umów trening w ${businessAddressLine}. Zadzwoń pod ${businessPhoneDisplay} albo napisz do mnie.`,
        bexley: 'trener personalny w Bexley',
        introMid: 'opisuje trening, a',
        prices: 'ceny',
        introAfter: 'pokazują każdy pakiet.',
        h2: 'Umów trening na WhatsAppie',
        bodyBefore: 'Napisz do mnie na WhatsAppie. Podaj cel i kiedy możesz trenować. Możesz też przeczytać',
        faq: 'FAQ treningu boksu',
        or: 'albo',
        first: 'pierwszy trening boksu',
        before: 'zanim napiszesz. Więcej o mnie jest na stronie',
        about: 'o mnie',
        book: 'Umów trening na WhatsAppie',
        schemaName: 'Kontakt AS Boxing & Fitness',
      }
    : {
        home: 'Home',
        crumb: 'Contact',
        h1: `Contact ${businessName}`,
        introBefore: `Book a session at ${businessAddressLine}. Call ${businessPhoneDisplay} or message on WhatsApp. The`,
        bexley: 'personal trainer in Bexley',
        introMid: 'page explains the service, and',
        prices: 'boxing personal training prices',
        introAfter: 'lists every package.',
        h2: 'Book on WhatsApp',
        bodyBefore: 'WhatsApp is the booking channel. Tell your coach your goal and when you can train. You can also read the',
        faq: 'boxing training FAQ',
        or: 'or',
        first: 'your first boxing session',
        before: 'before you message. More about the coach is on',
        about: 'about your coach',
        book: 'Book on WhatsApp',
        schemaName: 'Contact AS Boxing & Fitness',
      }

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: copy.schemaName,
    ...(pl ? { inLanguage: 'pl' } : {}),
    about: { '@id': businessId },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: copy.home, item: homeUrl },
        { '@type': 'ListItem', position: 2, name: copy.crumb, item: pageUrl },
      ],
    },
  }

  const linkClass = 'font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary'

  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, contactSchema) }} />
      <Navbar locale={locale} />
      <section className="mx-auto max-w-3xl px-4 pb-4 pt-36 sm:px-6 sm:pt-44">
        <nav aria-label={pl ? 'Ścieżka nawigacji' : 'Breadcrumb'} className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <Link href={localizedPath(locale, '/')} className="hover:text-primary">{copy.home}</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span className="text-primary">{copy.crumb}</span>
        </nav>
        <h1 className="text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          {copy.h1}
        </h1>
        <p className="mt-7 text-base leading-7 text-muted-foreground sm:text-lg">
          {copy.introBefore}{' '}
          <Link href={localizedPath(locale, '/')} className={linkClass}>{copy.bexley}</Link>{' '}
          {copy.introMid}{' '}
          <Link href={localizedPath(locale, '/boxing-coaching-prices')} className={linkClass}>{copy.prices}</Link>{' '}
          {copy.introAfter}
        </p>
        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.h2}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          {copy.bodyBefore}{' '}
          <Link href={localizedPath(locale, '/boxing-training-faq')} className={linkClass}>{copy.faq}</Link>{' '}
          {copy.or}{' '}
          <Link href={localizedPath(locale, '/first-boxing-session')} className={linkClass}>{copy.first}</Link>{' '}
          {copy.before}{' '}
          <Link href={localizedPath(locale, '/about')} className={linkClass}>{copy.about}</Link>.
        </p>
        <a href={createWhatsAppLink(getBookingMessages(locale).general)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {copy.book}
        </a>
      </section>
      <Contact showIntro={false} locale={locale} turnstile={isTurnstileEnabled()} />
      <AreasServed locale={locale} />
      <Footer locale={locale} />
      <MobileBooking locale={locale} />
    </main>
  )
}
