import Link from 'next/link'
import { Check, MapPin, MessageCircle, ShieldCheck, Target } from 'lucide-react'

import { EnquiryForm } from '@/components/enquiry-form'
import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { PictureImage } from '@/components/picture-image'
import { Pricing } from '@/components/pricing'
import { RichText } from '@/components/rich-text'
import { polishSessionOffers } from '@/content/pl/business-schema'
import { coachCredentialsPl, priceSummaryPl, whereSessionsSentencePl } from '@/content/pl/shared'
import { absoluteUrl, localizedPath, type Locale } from '@/lib/i18n'
import { serializeJsonLd } from '@/lib/json-ld'
import { businessAddressLine, businessId, coachCredentials, priceSummary, sessionOffers, whereSessionsSentence } from '@/lib/local-seo'
import { isTurnstileEnabled } from '@/lib/turnstile'
import { createWhatsAppLink, getBookingMessages } from '@/lib/whatsapp'

function faqsFor(locale: Locale) {
  if (locale === 'pl') {
    return [
      { question: 'Czy mogę zacząć bez doświadczenia w boksie?', answer: 'Tak. Trenuję osoby od zera i osoby, które już mają za sobą trening. Zaczynamy od Twojego poziomu: technika, forma albo pewność siebie.' },
      { question: 'Ile kosztuje trening?', answer: priceSummaryPl },
      { question: 'Gdzie odbywa się trening?', answer: whereSessionsSentencePl },
      { question: 'Czy mogę przyjechać z Bexley albo Erith?', answer: 'Tak. Przyjeżdżają osoby z Belvedere, Bexley i Erith. Napisz do mnie i sprawdź termin.' },
      { question: 'Ile kosztuje trening 2 na 1?', answer: 'Trening 2 na 1 kosztuje £70 za godzinę. Małe grupy (3+): od £90 za trening dla całej grupy. Prowadzę też treningi dla juniorów. Nie podaję przedziału wieku ani ceny. Napisz do mnie i zapytaj.' },
      { question: 'Czy jest parking?', answer: 'Tak. Darmowy parking jest przy Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA.' },
      { question: 'Kto prowadzi treningi?', answer: `${coachCredentialsPl} Trenuję po angielsku i po polsku.` },
      { question: 'Jakie masz kwalifikacje?', answer: 'Mam kwalifikacje Level 3 Personal Trainer i GB Boxing Tutor. Jestem w pełni ubezpieczony. Jestem 3-krotnym mistrzem Londynu i aktywnym zawodnikiem, z ponad 40 walkami.' },
      { question: 'Co zabrać na pierwszy trening?', answer: 'Weź wygodny strój, buty i wodę. Masz rękawice albo bandaże bokserskie? Zabierz je. Nie masz? Napisz do mnie przed treningiem, powiem, co jest potrzebne.' },
    ]
  }
  return [
    { question: 'Do I need boxing experience?', answer: 'No. Sessions are suitable for complete beginners as well as people who already train. Your first session starts at your level and focuses on the skills, fitness or confidence you want to build.' },
    { question: 'How much is a session?', answer: priceSummary },
    { question: 'Where does the coaching take place?', answer: whereSessionsSentence },
    { question: 'Is this suitable if I am coming from Bexley or Erith?', answer: 'Yes. Clients come from Belvedere, Bexley and Erith. Message on WhatsApp to check a time.' },
    { question: 'How much is a 2-to-1 session?', answer: 'A 2-to-1 session is £70 per hour. Small groups (3+): from £90 per session for the whole group. Sessions for juniors are also available. No age range or junior price is listed, so message on WhatsApp to ask.' },
    { question: 'Is there parking?', answer: 'Free parking is available at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA.' },
    { question: 'Who coaches the sessions?', answer: `${coachCredentials} Coaching is in English and Polish.` },
    { question: 'What qualifications does the coach have?', answer: 'Your coach is a Level 3 Personal Trainer and a GB Boxing Tutor, and is fully insured. Your coach is a 3x London Champion and an active competitive boxer with 40+ fights.' },
    { question: 'What should I bring to my first session?', answer: 'Wear comfortable training clothes and trainers, and bring water. If you have gloves or hand wraps, bring them along; if not, ask on WhatsApp before your session and your coach will confirm what you need.' },
  ]
}

export function BelvedereView({ locale = 'en' }: { locale?: Locale }) {
  const pl = locale === 'pl'
  const pageUrl = absoluteUrl(locale, '/boxing-coach-belvedere')
  const homeUrl = absoluteUrl(locale, '/')
  const faqs = faqsFor(locale)
  const credentials = pl ? coachCredentialsPl : coachCredentials
  const where = pl ? whereSessionsSentencePl : whereSessionsSentence
  const prices = pl ? priceSummaryPl : priceSummary
  const bookFirstSession = createWhatsAppLink(getBookingMessages(locale).belvedereCoaching)
  const copy = pl
    ? {
        place: 'Belvedere, Bexley',
        home: 'Strona główna',
        crumb: 'Trener boksu Belvedere',
        h1: 'Trener boksu Belvedere',
        intro: `Prowadzę trening w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. ${credentials} Trenuję po angielsku i po polsku. ${where} Możesz zacząć od zera. Sparing nie jest wymagany. ${prices}`,
        ask: 'Umów pierwszy trening',
        pricesCta: 'Zobacz ceny',
        note: 'Trening 1 na 1, 60 minut · £50 · Termin umawiamy indywidualnie',
        imageAlt: 'Boks na zawodach',
        coached: 'Wciąż startuję',
        record: '3-krotny mistrz Londynu · nr 2 w Anglii (2023) · ponad 40 walk · King of the Ring, Sweden',
        private: 'Trening boksu 1 na 1',
        notGeneric: 'To nie są ogólne zajęcia. Trening dopasowuję do Twojego celu.',
        p1: 'Prowadzę skupiony trening: zakładasz rękawice pierwszy raz, budujesz [fitness bokserski w Belvedere](/boxing-fitness-belvedere) albo poprawiasz technikę na [treningu boksu 1 na 1](/one-to-one-boxing-coaching). [Boks dla początkujących w Belvedere](/boxing-for-beginners-belvedere) to ten sam format, 1 na 1. Zobacz [ceny](/boxing-coaching-prices) i [pracę na tarczach](/boxing-padwork-training).',
        p2: 'Przyjeżdżają osoby z Belvedere, Bexley i Erith. Umawiasz prywatny trening na WhatsAppie. Godzina idzie za Twoim celem. Zobacz też: [trener personalny w Bexley](/). Trening personalny na siłowni prowadzę też w Erith. Zobacz: [trener personalny w Erith](/personal-trainer-erith).',
        expect: 'Czego się spodziewać',
        firstBell: 'Od pierwszego gongu pracujemy 1 na 1.',
        benefits: [
          'Pełny trening 1 na 1, 60 minut, dopasowany do Twojego poziomu i celu',
          'Technika, tarcze, ruch i fitness bokserski. Nie ogólne zajęcia obwodowe',
          'Prowadzę go ja: aktywny zawodnik, ponad 40 walk',
          'Możesz zacząć od zera. Sparing nie jest wymagany',
        ],
        catchment: 'Belvedere. Przyjeżdżają osoby z Bexley i Erith',
        based: 'Trening boksu z bazą w Belvedere.',
        parking: `Darmowy parking jest przy ${businessAddressLine}.`,
        directions: 'Wyznacz trasę',
        contact: 'kontakt i rezerwacja',
        whoTitle: 'Dla kogo',
        whoBody: 'Dla dorosłych, którzy chcą uwagi do siebie, elastycznego terminu i treningu pod prawdziwy cel. Od podstaw po umiejętności ringowe i fitness bokserski.',
        beginnerTitle: 'Możesz zacząć od zera',
        beginnerBody: 'Nie musisz mieć doświadczenia. Napisz do mnie przed treningiem. Zaczynamy w tempie, które jest dla Ciebie w porządku.',
        other: 'Inne miejsca',
        otherTitle: 'Gdzie jeszcze trenujemy',
        bexley: 'trener boksu w Bexley',
        about: 'o mnie',
        faqEyebrow: 'Najczęstsze pytania',
        faqTitle: 'Przed pierwszym treningiem',
        message: 'Napisz do mnie',
        askNote: 'Zapytaj o termin, cel albo o to, co zabrać, zanim się umówisz.',
        schemaName: 'Trener boksu Belvedere',
        schemaDescription: 'Prywatny trening boksu 1 na 1 w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA.',
      }
    : {
        place: 'Belvedere, Bexley',
        home: 'Home',
        crumb: 'Boxing Coach Belvedere',
        h1: 'Boxing Coach Belvedere',
        intro: `AS Boxing & Fitness coaches at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. ${credentials} Coaching is in English and Polish. ${where} Beginners are welcome and sparring is not required. ${prices}`,
        ask: 'Ask about your first session',
        pricesCta: 'View private coaching prices',
        note: '60-minute 1-to-1 session · £50 · Appointment-based availability',
        imageAlt: 'Boxing in competition',
        coached: 'Coached by a competitor',
        record: '3x London Champion · No. 2 in England 2023 · 40+ fights · King of the Ring, Sweden',
        private: 'Private boxing training',
        notGeneric: 'Not a generic class. A session designed for your goal.',
        p1: 'AS Boxing & Fitness is for people who want focused coaching, whether you are putting on gloves for the first time, building [boxing fitness in Belvedere](/boxing-fitness-belvedere) or improving your technique with [1-to-1 boxing coaching](/one-to-one-boxing-coaching). [boxing for beginners in Belvedere](/boxing-for-beginners-belvedere) uses the same private format. See [boxing personal training prices](/boxing-coaching-prices) and [boxing padwork training](/boxing-padwork-training).',
        p2: 'Clients come from Belvedere, Bexley and Erith. You book a private boxing appointment on WhatsApp, and the hour follows your goal. See the [personal trainer in Bexley](/). Gym personal training is also available in Erith. See a [personal trainer in Erith](/personal-trainer-erith).',
        expect: 'What to expect',
        firstBell: 'Personal coaching from the first bell.',
        benefits: [
          'A full 60-minute one-to-one session built around your level and goal',
          'Technique, pads, movement and boxing fitness — not a generic circuit class',
          'Coaching from an active competitive boxer with 40+ fights',
          'Beginner-friendly, with no pressure to spar',
        ],
        catchment: 'Belvedere base, Bexley and Erith catchment',
        based: 'Private boxing coaching based in Belvedere.',
        parking: `Free parking is available at ${businessAddressLine}.`,
        directions: 'Get directions',
        contact: 'contact and booking',
        whoTitle: 'Who this is for',
        whoBody: 'Adults looking for individual attention, a flexible appointment and a session tailored to a real goal — from learning the basics to building ring skills and boxing fitness.',
        beginnerTitle: 'Beginner-friendly by design',
        beginnerBody: 'No previous experience is needed. You can ask questions before you book and start at a pace that is right for you.',
        other: 'Other areas',
        otherTitle: 'Other areas we serve',
        bexley: 'boxing coach in Bexley',
        about: 'about your coach',
        faqEyebrow: 'Frequently asked questions',
        faqTitle: 'Before your first session',
        message: 'Message on WhatsApp',
        askNote: 'Ask about availability, your goal or what to bring before you book.',
        schemaName: 'Boxing Coach Belvedere',
        schemaDescription: 'Private 1-to-1 boxing coaching at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA.',
      }

  const localCoachingSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: copy.schemaName,
        serviceType: pl ? 'Trening personalny z boksem' : 'Boxing personal training',
        description: copy.schemaDescription,
        url: pageUrl,
        provider: { '@id': businessId },
        areaServed: { '@type': 'City', name: 'Belvedere' },
        offers: pl ? polishSessionOffers() : sessionOffers,
        ...(pl ? { inLanguage: 'pl' } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: copy.home, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: copy.crumb, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        ...(pl ? { inLanguage: 'pl' } : {}),
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  }

  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, localCoachingSchema) }} />
      <link rel="preload" as="image" href="/image.avif" type="image/avif" fetchPriority="high" />
      <Navbar locale={locale} />
      <section className="relative overflow-hidden border-b border-border pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(173,22,37,0.28),transparent_42%),linear-gradient(to_bottom,rgba(0,0,0,0.1),rgba(0,0,0,0.72))]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 sm:pb-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-8 lg:pb-28">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {copy.place}
            </p>
            <nav aria-label={pl ? 'Ścieżka nawigacji' : 'Breadcrumb'} className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <Link href={localizedPath(locale, '/')} className="hover:text-primary">{copy.home}</Link>
              <span aria-hidden="true">/</span>
              <span className="text-primary">{copy.crumb}</span>
            </nav>
            <h1 className="max-w-2xl text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.h1}</h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{copy.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={bookFirstSession} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {copy.ask}
              </a>
              <a href="#pricing" className="inline-flex min-h-14 items-center justify-center border border-border px-6 py-4 text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary">{copy.pricesCta}</a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{copy.note}</p>
          </div>
          <div className="relative mx-auto w-full max-w-xl overflow-hidden border border-border bg-card shadow-2xl">
            <PictureImage webpSrc="/image.webp" avifSrc="/image.avif" alt={copy.imageAlt} width={1146} height={572} className="aspect-[1.55/1] h-full w-full object-cover object-center" loading="eager" fetchPriority="high" sizes="(max-width: 1024px) 100vw, 42vw" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-5 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{copy.coached}</p>
              <p className="mt-2 text-lg font-semibold text-white">{copy.record}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{copy.private}</p>
            <h2 className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.notGeneric}</h2>
          </div>
          <div className="space-y-6 text-base leading-7 text-muted-foreground sm:text-lg">
            <p><RichText text={copy.p1} locale={locale} /></p>
            <p><RichText text={copy.p2} locale={locale} /></p>
          </div>
        </div>
      </section>
      <section className="border-y border-border bg-secondary/30 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{copy.expect}</p>
            <h2 className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.firstBell}</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {copy.benefits.map((benefit) => (
              <div key={benefit} className="flex gap-4 border border-border bg-card p-5 sm:p-6">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <p className="leading-7 text-muted-foreground">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Pricing locale={locale} />
      <section className="border-y border-border bg-secondary/30 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{copy.catchment}</p>
            <h2 className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.based}</h2>
            <p className="mt-6 max-w-xl leading-7 text-muted-foreground">{where} {copy.parking}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="https://www.google.com/maps/dir/?api=1&destination=66+Gilbert+Rd%2C+Belvedere%2C+DA17+5DA&travelmode=driving" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-border px-5 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {copy.directions}
              </a>
              <Link href={localizedPath(locale, '/contact')} className="inline-flex items-center justify-center gap-2 border border-border px-5 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary">{copy.contact}</Link>
            </div>
          </div>
          <div className="border border-border bg-card p-6 sm:p-8">
            <div className="flex gap-4">
              <Target className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-bold uppercase" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.whoTitle}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{copy.whoBody}</p>
              </div>
            </div>
            <div className="mt-6 flex gap-4 border-t border-border pt-6">
              <ShieldCheck className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-bold uppercase" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.beginnerTitle}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{copy.beginnerBody}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{copy.other}</p>
          <h2 className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.otherTitle}</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            <li><Link href={localizedPath(locale, '/boxing-coach-bexley')} className="font-semibold leading-7 text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">{copy.bexley}</Link></li>
            <li><Link href={localizedPath(locale, '/about')} className="font-semibold leading-7 text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">{copy.about}</Link></li>
          </ul>
        </div>
      </section>
      <section className="pb-4 pt-16 sm:pt-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <EnquiryForm locale={locale} turnstile={isTurnstileEnabled()} />
        </div>
      </section>
      <section id="faq" className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{copy.faqEyebrow}</p>
            <h2 className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.faqTitle}</h2>
          </div>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-5">
                <h3 className="text-lg font-semibold">{faq.question}</h3>
                <p className="max-w-3xl pt-3 leading-7 text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href={bookFirstSession} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {copy.message}
            </a>
            <p className="mt-4 text-sm text-muted-foreground">{copy.askNote}</p>
          </div>
        </div>
      </section>
      <Footer locale={locale} />
      <MobileBooking locale={locale} />
    </main>
  )
}
