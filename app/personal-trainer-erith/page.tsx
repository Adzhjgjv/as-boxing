import type { Metadata } from 'next'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { Pricing } from '@/components/pricing'
import {
  businessId,
  erithLocationLine,
  erithMembershipAnswer,
  erithMembershipQuestion,
} from '@/lib/local-seo'
import { bookingMessages, createWhatsAppLink } from '@/lib/whatsapp'

const pageUrl = 'https://www.asboxingfitness.com/personal-trainer-erith'
const bookLink = createWhatsAppLink(bookingMessages.general)

export const metadata: Metadata = {
  title: 'Personal Trainer Erith',
  description:
    'Personal trainer in Erith for strength, fat loss and beginners. Gym sessions, with boxing added if you want it. From £50. Book on WhatsApp.',
  alternates: { canonical: '/personal-trainer-erith' },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'Personal Trainer Erith | AS Boxing & Fitness',
    description:
      'Personal trainer in Erith for strength, fat loss and beginners. Gym sessions, with boxing added if you want it. From £50.',
  },
}

const erithServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Strength, fat loss and beginner personal training',
  serviceType: 'Personal training',
  url: pageUrl,
  provider: { '@id': businessId },
  areaServed: { '@type': 'City', name: 'Erith' },
  offers: {
    '@type': 'Offer',
    price: '50',
    priceCurrency: 'GBP',
  },
}

const faqs = [
  {
    question: erithMembershipQuestion,
    answer: erithMembershipAnswer,
  },
  {
    question: 'Can boxing be part of a gym session?',
    answer: 'Yes. Boxing can be added to your sessions.',
  },
  {
    question: 'Do you coach juniors in Erith?',
    answer: 'Juniors sessions are at Belvedere Boxing Club.',
  },
  {
    question: 'How much does a session cost?',
    answer:
      'A single 60-minute 1-to-1 session is £50. A block of 5 is £200 (£40 each), to be used within 6 weeks. A block of 10 is £380, to be used within 12 weeks. A 2-to-1 session is £70 per hour. Small groups (3+): from £90 per session for the whole group.',
  },
]

export default function PersonalTrainerErithPage() {
  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(erithServiceSchema) }} />
      <Navbar />
      <article className="mx-auto max-w-3xl px-4 pb-4 pt-36 sm:px-6 sm:pt-44">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span className="text-primary">Personal Trainer Erith</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Erith</p>
        <h1
          className="mt-4 text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl"
          style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
        >
          Personal Trainer Erith
        </h1>
        <p className="mt-7 text-base leading-7 text-muted-foreground sm:text-lg">
          One-to-one gym personal training in Erith for strength, fat loss, or your first steps in training. Boxing can be added to your sessions. The wider service is the{' '}
          <Link href="/" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">
            personal trainer in Bexley
          </Link>
          .
        </p>
        <p className="mt-4 leading-7 text-muted-foreground">{erithLocationLine}</p>
        <a
          href={bookLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Book on WhatsApp
        </a>

        <h2 className="mt-14 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Strength
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          Strength sessions are built around what you can train this week. The work stays with you, in the gym, and is adjusted as you get stronger.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Fat loss
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          Fat-loss sessions are gym personal training planned around your goal. There is no fixed result and no set number of weeks.
        </p>

        <h2 id="beginners" className="mt-12 scroll-mt-32 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Never trained before
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          Start at your level. No experience is needed. The first sessions show you how to train in the gym, at a pace you can repeat next week.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Boxing
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          Boxing can be added to your sessions. Boxing-only sessions also run at Belvedere Boxing Club. Juniors sessions are at Belvedere Boxing Club.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Questions
        </h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <h3 className="text-lg font-semibold">{faq.question}</h3>
              <p className="pt-3 leading-7 text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </article>
      <Pricing />
      <Footer />
      <MobileBooking />
    </main>
  )
}
