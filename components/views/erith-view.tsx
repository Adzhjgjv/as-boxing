import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { Pricing } from '@/components/pricing'
import {
  erithLocationLinePl,
  erithMembershipAnswerPl,
  erithMembershipQuestionPl,
  priceSummaryPl,
} from '@/content/pl/shared'
import { absoluteUrl, localizedPath, type Locale } from '@/lib/i18n'
import { serializeJsonLd } from '@/lib/json-ld'
import { businessId, erithLocationLine, erithMembershipAnswer, erithMembershipQuestion, priceSummary } from '@/lib/local-seo'
import { createWhatsAppLink, getBookingMessages } from '@/lib/whatsapp'

export function ErithView({ locale = 'en' }: { locale?: Locale }) {
  const pl = locale === 'pl'
  const pageUrl = absoluteUrl(locale, '/personal-trainer-erith')
  const bookLink = createWhatsAppLink(getBookingMessages(locale).general)
  const faqs = pl
    ? [
        { question: erithMembershipQuestionPl, answer: erithMembershipAnswerPl },
        { question: 'Czy mogę dołożyć boks do treningu na siłowni?', answer: 'Tak. Jeśli chcesz, dołożę boks do Twoich treningów.' },
        { question: 'Czy prowadzisz treningi dla juniorów w Erith?', answer: 'Nie. Treningi dla juniorów są w Belvedere Boxing Club.' },
        { question: 'Ile kosztuje trening?', answer: priceSummaryPl },
      ]
    : [
        { question: erithMembershipQuestion, answer: erithMembershipAnswer },
        { question: 'Can boxing be part of a gym session?', answer: 'Yes. Boxing can be added to your sessions.' },
        { question: 'Do you coach juniors in Erith?', answer: 'Juniors sessions are at Belvedere Boxing Club.' },
        { question: 'How much does a session cost?', answer: priceSummary },
      ]
  const copy = pl
    ? {
        home: 'Strona główna',
        crumb: 'Trener personalny Erith',
        eyebrow: 'Erith',
        h1: 'Trener personalny Erith',
        introBefore: 'Treningi personalne 1 na 1 na siłowni w Erith: siła, spalanie tłuszczu albo pierwsze kroki w treningu. Jeśli chcesz, dołożę do nich boks. Zobacz też:',
        bexley: 'trener personalny w Bexley',
        location: erithLocationLinePl,
        book: 'Umów trening na WhatsAppie',
        strength: 'Siła',
        strengthBody: 'Treningi siłowe dobieram do tego, co możesz zrobić w danym tygodniu. Pracujemy razem na siłowni, a gdy rośnie Twoja siła, dostosowuję plan.',
        fat: 'Spalanie tłuszczu',
        fatBody: 'Treningi na spalanie tłuszczu to trening personalny na siłowni dopasowany do Twojego celu. Nie ma z góry ustalonego wyniku ani liczby tygodni.',
        beginners: 'Pierwszy trening',
        beginnersBody: 'Zaczynamy od Twojego poziomu. Nie musisz mieć doświadczenia. Na pierwszych treningach pokażę Ci, jak trenować na siłowni, w tempie, które da się powtórzyć w kolejnym tygodniu.',
        boxing: 'Boks',
        boxingBody: 'Jeśli chcesz, dołożę boks do treningu na siłowni. Treningi tylko bokserskie prowadzę też w Belvedere Boxing Club. Treningi dla juniorów są w Belvedere Boxing Club.',
        questions: 'Pytania',
        serviceName: 'Trening personalny: siła, spalanie tłuszczu i początki',
      }
    : {
        home: 'Home',
        crumb: 'Personal Trainer Erith',
        eyebrow: 'Erith',
        h1: 'Personal Trainer Erith',
        introBefore: 'One-to-one gym personal training in Erith for strength, fat loss, or your first steps in training. Boxing can be added to your sessions. The wider service is the',
        bexley: 'personal trainer in Bexley',
        location: erithLocationLine,
        book: 'Book on WhatsApp',
        strength: 'Strength',
        strengthBody: 'Strength sessions are built around what you can train this week. The work stays with you, in the gym, and is adjusted as you get stronger.',
        fat: 'Fat loss',
        fatBody: 'Fat-loss sessions are gym personal training planned around your goal. There is no fixed result and no set number of weeks.',
        beginners: 'Never trained before',
        beginnersBody: 'Start at your level. No experience is needed. The first sessions show you how to train in the gym, at a pace you can repeat next week.',
        boxing: 'Boxing',
        boxingBody: 'Boxing can be added to your sessions. Boxing-only sessions also run at Belvedere Boxing Club. Juniors sessions are at Belvedere Boxing Club.',
        questions: 'Questions',
        serviceName: 'Strength, fat loss and beginner personal training',
      }

  const erithServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: copy.serviceName,
    serviceType: pl ? 'Trening personalny' : 'Personal training',
    url: pageUrl,
    provider: { '@id': businessId },
    areaServed: { '@type': 'City', name: 'Erith' },
    ...(pl ? { inLanguage: 'pl' } : {}),
    offers: { '@type': 'Offer', price: '50', priceCurrency: 'GBP' },
  }

  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, erithServiceSchema) }} />
      <Navbar locale={locale} />
      <article className="mx-auto max-w-3xl px-4 pb-4 pt-36 sm:px-6 sm:pt-44">
        <nav aria-label={pl ? 'Ścieżka nawigacji' : 'Breadcrumb'} className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <Link href={localizedPath(locale, '/')} className="hover:text-primary">{copy.home}</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span className="text-primary">{copy.crumb}</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{copy.eyebrow}</p>
        <h1 className="mt-4 text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          {copy.h1}
        </h1>
        <p className="mt-7 text-base leading-7 text-muted-foreground sm:text-lg">
          {copy.introBefore}{' '}
          <Link href={localizedPath(locale, '/')} className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">{copy.bexley}</Link>.
        </p>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.location}</p>
        <a href={bookLink} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {copy.book}
        </a>
        <h2 className="mt-14 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.strength}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.strengthBody}</p>
        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.fat}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.fatBody}</p>
        <h2 id="beginners" className="mt-12 scroll-mt-32 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.beginners}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.beginnersBody}</p>
        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.boxing}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.boxingBody}</p>
        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.questions}</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <h3 className="text-lg font-semibold">{faq.question}</h3>
              <p className="pt-3 leading-7 text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </article>
      <Pricing locale={locale} />
      <Footer locale={locale} />
      <MobileBooking locale={locale} />
    </main>
  )
}
