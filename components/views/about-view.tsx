import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import {
  coachCredentialsPl,
  pureGymTrainsClientsLinePl,
  whereSessionsSentencePl,
} from '@/content/pl/shared'
import { absoluteUrl, localizedPath, type Locale } from '@/lib/i18n'
import { serializeJsonLd } from '@/lib/json-ld'
import {
  businessAddressLine,
  businessId,
  businessName,
  coachCredentials,
  pureGymTrainsClientsLine,
  whereSessionsSentence,
} from '@/lib/local-seo'
import { createWhatsAppLink, getBookingMessages } from '@/lib/whatsapp'

export function AboutView({ locale = 'en' }: { locale?: Locale }) {
  const pl = locale === 'pl'
  const pageUrl = absoluteUrl(locale, '/about')
  const homeUrl = absoluteUrl(locale, '/')
  const credentials = pl ? coachCredentialsPl : coachCredentials
  const where = pl ? whereSessionsSentencePl : whereSessionsSentence
  const venue = pl ? pureGymTrainsClientsLinePl : pureGymTrainsClientsLine
  const copy = pl
    ? {
        crumb: 'O trenerze',
        home: 'Strona główna',
        h1: `O ${businessName}`,
        intro: `${businessName} to trener personalny od boksu. Sesje bokserskie są w ${businessAddressLine}. ${credentials} Trening jest po angielsku i po polsku. Terminy umawiamy indywidualnie.`,
        coachTitle: 'Twój trener: 3-krotny mistrz Londynu i aktywny zawodnik',
        coachBody: `${credentials} Trening jest praktyczny i dopasowany do osoby na sesji. Przeczytaj, co napisali klienci w`,
        reviews: 'opiniach klientów',
        howTitle: 'Jak wyglądają sesje',
        howBody: 'Sesja boksu w Belvedere Boxing Club jest prywatna i 1 na 1, po umówieniu. Początkujący są mile widziani, a sparing nie jest wymagany. Mówisz, nad czym chcesz pracować w boksie, i godzina idzie za tym. Ceny są na stronie',
        prices: 'cen treningu personalnego z boksem',
        langTitle: 'Trening po angielsku i po polsku',
        langBody: 'Sesje są po angielsku i po polsku. Cena nie zmienia się z językiem. Więcej jest na stronie',
        langLink: 'treningu boksu po angielsku i po polsku',
        whoTitle: 'Dla kogo są sesje',
        whoBody: 'Ludzie umawiają się pod formę, technikę, pierwszą lekcję, godzinę 2 na 1 albo małą grupę. Małe grupy (3+): od £90 za sesję dla całej grupy. Są też sesje dla juniorów. Główna strona usługi to',
        bexley: 'trener personalny w Bexley',
        whereTitle: 'Gdzie trenujemy',
        links: [
          { href: '/boxing-coach-bexley', label: 'trener boksu w Bexley' },
          { href: '/boxing-coach-belvedere', label: 'trener boksu w Belvedere' },
          { href: '/personal-trainer-erith', label: 'trener personalny w Erith' },
          { href: '/contact', label: 'kontakt i rezerwacja' },
        ],
        book: 'Umów na WhatsAppie',
        schemaName: 'O AS Boxing & Fitness',
        schemaDescription: 'Trener AS Boxing & Fitness: 3-krotny mistrz Londynu i aktywny zawodnik, trening 1 na 1 w Belvedere Boxing Club w Belvedere.',
        crumbAbout: 'O trenerze',
      }
    : {
        crumb: 'About',
        home: 'Home',
        h1: `About ${businessName}`,
        intro: `${businessName} is a personal trainer for boxing. Boxing sessions are at ${businessAddressLine}. ${credentials} Coaching is in English and Polish. Sessions are by appointment.`,
        coachTitle: 'Your coach: 3x London Champion and active competitor',
        coachBody: `${credentials} The coaching is practical and adjusted to the person in the session. Read what clients have written in the`,
        reviews: 'client reviews',
        howTitle: 'How sessions work',
        howBody: 'A boxing session at Belvedere Boxing Club is private and one-to-one, by appointment. Beginners are welcome and sparring is not required. You say what you want to work on in the boxing, and the hour follows that. Prices are on',
        prices: 'boxing personal training prices',
        langTitle: 'Coaching in English and Polish',
        langBody: 'Sessions are in English and Polish. The price does not change with the language. More detail is on',
        langLink: 'English and Polish boxing coaching',
        whoTitle: 'Who sessions are for',
        whoBody: 'People book for fitness, technique, a first lesson, a 2-to-1 hour, or a small group. Small groups (3+): from £90 per session for the whole group. Sessions for juniors are available too. The main service page is the',
        bexley: 'personal trainer in Bexley',
        whereTitle: 'Where we train',
        links: [
          { href: '/boxing-coach-bexley', label: 'boxing coach in Bexley' },
          { href: '/boxing-coach-belvedere', label: 'boxing coach in Belvedere' },
          { href: '/personal-trainer-erith', label: 'personal trainer in Erith' },
          { href: '/contact', label: 'contact and booking' },
        ],
        book: 'Book on WhatsApp',
        schemaName: 'About AS Boxing & Fitness',
        schemaDescription:
          'The coach behind AS Boxing & Fitness: 3x London Champion and active competitor, coaching 1-to-1 at Belvedere Boxing Club, Belvedere.',
        crumbAbout: 'About',
      }

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: copy.schemaName,
    description: copy.schemaDescription,
    ...(pl ? { inLanguage: 'pl' } : {}),
    about: { '@id': businessId },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: copy.home, item: homeUrl },
        { '@type': 'ListItem', position: 2, name: copy.crumbAbout, item: pageUrl },
      ],
    },
  }

  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, aboutSchema) }} />
      <Navbar locale={locale} />
      <article className="mx-auto max-w-3xl px-4 pb-20 pt-36 sm:px-6 sm:pt-44">
        <nav aria-label={pl ? 'Ścieżka nawigacji' : 'Breadcrumb'} className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <Link href={localizedPath(locale, '/')} className="hover:text-primary">{copy.home}</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span className="text-primary">{copy.crumb}</span>
        </nav>
        <h1 className="text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          {copy.h1}
        </h1>
        <p className="mt-7 text-base leading-7 text-muted-foreground sm:text-lg">{copy.intro}</p>
        <h2 className="mt-14 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.coachTitle}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          {copy.coachBody}{' '}
          <Link href={localizedPath(locale, '/#testimonials')} className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">{copy.reviews}</Link>.
        </p>
        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.howTitle}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          {copy.howBody}{' '}
          <Link href={localizedPath(locale, '/boxing-coaching-prices')} className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">{copy.prices}</Link>.
        </p>
        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.langTitle}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          {copy.langBody}{' '}
          <Link href={localizedPath(locale, '/boxing-coaching-english-polish')} className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">{copy.langLink}</Link>.
        </p>
        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.whoTitle}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          {copy.whoBody}{' '}
          <Link href={localizedPath(locale, '/')} className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">{copy.bexley}</Link>.
        </p>
        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.whereTitle}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{where} {venue}</p>
        <ul className="mt-6 space-y-3">
          {copy.links.map((link) => (
            <li key={link.href}>
              <Link href={localizedPath(locale, link.href)} className="font-semibold underline decoration-primary/60 underline-offset-4 hover:text-primary">{link.label}</Link>
            </li>
          ))}
        </ul>
        <a href={createWhatsAppLink(getBookingMessages(locale).general)} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {copy.book}
        </a>
      </article>
      <Footer locale={locale} />
      <MobileBooking locale={locale} />
    </main>
  )
}
