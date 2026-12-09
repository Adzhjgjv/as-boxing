import type { Metadata } from 'next'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { Pricing } from '@/components/pricing'
import {
  businessAddressLine,
  businessId,
  coachCredentials,
  priceSummary,
  locationAnswer,
  sessionOffers,
} from '@/lib/local-seo'
import { bookingMessages, createWhatsAppLink } from '@/lib/whatsapp'

const pageUrl = 'https://www.asboxingfitness.com/boxing-personal-trainer-erith'

export const metadata: Metadata = {
  title: 'Boxing Personal Trainer Erith',
  description:
    'Boxing personal training for Erith clients: private 1-to-1 sessions at nearby Belvedere Boxing Club, Belvedere, with a 3x London Champion. From £50.',
  alternates: { canonical: '/boxing-personal-trainer-erith' },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'Boxing Personal Trainer Erith | AS Boxing & Fitness',
    description:
      'Boxing personal training for Erith clients at Belvedere Boxing Club, with a 3x London Champion. From £50.',
  },
}

const erithSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: 'Boxing Personal Trainer Erith',
      serviceType: 'Boxing personal training',
      description:
        'Boxing personal training for clients from Erith. The business address is Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA.',
      url: pageUrl,
      provider: { '@id': businessId },
      areaServed: { '@type': 'City', name: 'Erith' },
      offers: sessionOffers,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.asboxingfitness.com/' },
        { '@type': 'ListItem', position: 2, name: 'Boxing Personal Trainer Erith', item: pageUrl },
      ],
    },
  ],
}

const faqs = [
  {
    question: 'Where do clients from Erith train?',
    answer: locationAnswer,
  },
  {
    question: 'What can I work on?',
    answer:
      'Fitness, technique, confidence, or a first lesson. No boxing experience is needed, and sparring is not required.',
  },
  {
    question: 'How much does a session cost?',
    answer: priceSummary,
  },
  {
    question: 'Which languages?',
    answer: 'Coaching is in English and Polish.',
  },
]

export default function ErithPage() {
  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(erithSchema) }} />
      <Navbar />
      <article className="mx-auto max-w-3xl px-4 pb-8 pt-36 sm:px-6 sm:pt-44">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span className="text-primary">Boxing Personal Trainer Erith</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Erith</p>
        <h1
          className="mt-4 text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl"
          style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
        >
          Boxing Personal Trainer Erith
        </h1>
        <p className="mt-7 text-base leading-7 text-muted-foreground sm:text-lg">
          This page is for people in Erith who want boxing personal training with AS Boxing &amp; Fitness. The business address is {businessAddressLine}. You book a private session there. {coachCredentials} Coaching is in English and Polish. Sessions are by appointment.
        </p>

        <h2 className="mt-14 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Boxing personal training for clients from Erith
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          Erith clients use the same coach and the same prices as everyone else. The page is here so the Erith search has its own answer: who coaches, what a session is for, and where you go. The main service is the <Link href="/" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">personal trainer in Bexley</Link>.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Where sessions take place
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          {locationAnswer} The Belvedere venue is the address on the business profile. Neighbouring pages: <Link href="/boxing-coach-bexley" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing coach in Bexley</Link> and <Link href="/boxing-coach-belvedere" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing coach in Belvedere</Link>.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          What you can work on
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          Fitness, technique, confidence, or getting started. A first hour can stay simple: stance, a few punches, and pads if you want them. Guides that help before you book include <Link href="/boxing-fitness-training" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing fitness training</Link>, <Link href="/boxing-for-beginners-belvedere" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing for beginners in Belvedere</Link> and <Link href="/boxing-coaching-english-polish" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">English and Polish boxing coaching</Link>.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Prices
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          {priceSummary} The full list is on <Link href="/boxing-coaching-prices" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing personal training prices</Link>. To book, use <Link href="/contact" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">contact and booking</Link>.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Questions from Erith clients
        </h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <h3 className="text-lg font-semibold">{faq.question}</h3>
              <p className="pt-3 leading-7 text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>

        <a
          href={createWhatsAppLink(bookingMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Book on WhatsApp
        </a>
      </article>
      <Pricing />
      <Footer />
      <MobileBooking />
    </main>
  )
}
