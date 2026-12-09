import Link from 'next/link'
import { ArrowRight, BookOpen, MapPin, MessageCircle } from 'lucide-react'

import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { categoryOrderPl, coachCredentialsPl, guideCountLabel, priceSummaryPl, whereSessionsSentencePl } from '@/content/pl/shared'
import { getSeoChrome } from '@/content/seo-chrome'
import { getSeoPages } from '@/content/seo'
import { absoluteUrl, localizedPath, type Locale } from '@/lib/i18n'
import { serializeJsonLd } from '@/lib/json-ld'
import { coachCredentials, priceSummary, whereSessionsSentence } from '@/lib/local-seo'
import { createWhatsAppLink, getBookingMessages } from '@/lib/whatsapp'

const categoryOrderEn = ['Private coaching', 'Beginner guide', 'Boxing fitness', 'Technique guide', 'Practical guide'] as const

export function GuidesView({ locale = 'en' }: { locale?: Locale }) {
  const pl = locale === 'pl'
  const pages = getSeoPages(locale)
  const chrome = getSeoChrome(locale)
  const pageUrl = absoluteUrl(locale, '/boxing-guides')
  const bookingLink = createWhatsAppLink(getBookingMessages(locale).firstSession)
  const credentials = pl ? coachCredentialsPl : coachCredentials
  const where = pl ? whereSessionsSentencePl : whereSessionsSentence
  const prices = pl ? priceSummaryPl : priceSummary
  const categories = pl ? categoryOrderPl : categoryOrderEn
  const copy = pl
    ? {
        eyebrow: 'Biblioteka treningu boksu',
        h1: 'Poradniki bokserskie od AS Boxing & Fitness',
        intro: `Te poradniki odpowiadają na praktyczne pytania przed prywatną sesją: gdzie jest trening, czego potrzebuje początkujący, jak wygląda prowadzenie i ile to kosztuje. ${credentials} Trening jest po angielsku i po polsku. ${where} ${prices} Początkujący mogą zacząć bez sparingu.`,
        ask: 'Zapytaj o pierwszą sesję',
        private: 'Prywatny trening boksu',
        localEyebrow: 'Trening prywatny, lokalne fakty',
        byTopic: 'Poradniki boksu według tematu',
        listIntroBefore: 'Strona trenera w Bexley jest na liście poniżej. Zobacz też',
        belvedere: 'trenera boksu w Belvedere',
        and: 'i',
        erith: 'trenera personalnego w Erith',
        browse: 'Przeglądaj według tematu',
        readyEyebrow: 'Belvedere, Bexley',
        ready: 'Chcesz spróbować prywatnego treningu boksu?',
        message: 'Napisz na WhatsAppie',
        read: 'Czytaj poradnik',
        schemaName: 'Poradniki bokserskie AS Boxing & Fitness',
        schemaDescription: 'Poradniki boksu dla początkujących i informacje o prywatnym treningu od AS Boxing & Fitness w Belvedere, Bexley.',
      }
    : {
        eyebrow: 'Boxing training library',
        h1: 'Boxing Guides from AS Boxing & Fitness',
        intro: `These guides answer practical questions before a private session: where training happens, what a beginner needs, how coaching works and what it costs. ${credentials} Coaching is in English and Polish. ${where} ${prices} Beginners can start without sparring.`,
        ask: 'Ask about a first session',
        private: 'Private boxing coaching',
        localEyebrow: 'Private coaching, local facts',
        byTopic: 'Boxing guides by topic',
        listIntroBefore: 'The Bexley coach page is in the list below. Also see the',
        belvedere: 'boxing coach in Belvedere',
        and: 'and a',
        erith: 'personal trainer in Erith',
        browse: 'Browse by topic',
        readyEyebrow: 'Belvedere, Bexley',
        ready: 'Ready to try private boxing coaching?',
        message: 'Message on WhatsApp',
        read: 'Read guide',
        schemaName: 'AS Boxing & Fitness boxing guides',
        schemaDescription: 'Beginner-friendly boxing guides and private coaching information from AS Boxing & Fitness in Belvedere, Bexley.',
      }

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#collection`,
    name: copy.schemaName,
    description: copy.schemaDescription,
    url: pageUrl,
    ...(pl ? { inLanguage: 'pl' } : {}),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: pages.map((page, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(locale, `/${page.slug}`),
        name: page.title,
      })),
    },
  }
  const linkClass = 'font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary'

  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, itemListSchema) }} />
      <Navbar locale={locale} />
      <section className="relative overflow-hidden border-b border-border pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(173,22,37,0.27),transparent_43%),linear-gradient(to_bottom,rgba(0,0,0,0.12),rgba(0,0,0,0.74))]" />
        <div className="relative mx-auto max-w-5xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
            {copy.h1}
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">{copy.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {copy.ask}
            </a>
            <Link href={localizedPath(locale, '/boxing-coach-belvedere')} className="inline-flex min-h-14 items-center justify-center border border-border px-6 py-4 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary">
              {copy.private}
            </Link>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{copy.localEyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold uppercase tracking-tight sm:text-4xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.byTopic}</h2>
            <p className="mt-5 leading-8 text-muted-foreground sm:text-lg">
              {copy.listIntroBefore}{' '}
              <Link href={localizedPath(locale, '/boxing-coach-belvedere')} className={linkClass}>{copy.belvedere}</Link>{' '}
              {copy.and}{' '}
              <Link href={localizedPath(locale, '/personal-trainer-erith')} className={linkClass}>{copy.erith}</Link>.
            </p>
          </div>
          <div className="mt-14 space-y-16">
            {categories.map((category) => {
              const group = pages.filter((page) => page.category === category)
              return (
                <section key={category} id={category.toLowerCase().replaceAll(' ', '-')}>
                  <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{copy.browse}</p>
                      <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight sm:text-4xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{category}</h2>
                    </div>
                    <p className="text-sm text-muted-foreground">{guideCountLabel(group.length, locale)}</p>
                  </div>
                  <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {group.map((page) => (
                      <Link key={page.slug} href={localizedPath(locale, `/${page.slug}`)} className="group flex min-h-64 flex-col border border-border bg-card p-6 transition-colors hover:border-primary">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{page.kind === 'service' ? chrome.serviceKind : page.category}</p>
                        <h3 className="mt-3 text-2xl font-bold uppercase leading-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{page.h1}</h3>
                        <p className="mt-4 line-clamp-3 leading-7 text-muted-foreground">{page.description}</p>
                        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-primary">{copy.read} <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                      </Link>
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      </section>
      <section className="border-y border-border bg-secondary/20 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary"><MapPin className="h-4 w-4" aria-hidden="true" /> {copy.readyEyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold uppercase tracking-tight sm:text-4xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.ready}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">{prices}</p>
          </div>
          <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {copy.message}
          </a>
        </div>
      </section>
      <Footer locale={locale} />
      <MobileBooking locale={locale} />
    </main>
  )
}
