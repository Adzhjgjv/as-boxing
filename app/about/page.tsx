import type { Metadata } from 'next'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import {
  businessAddressLine,
  businessId,
  businessName,
  coachCredentials,
  pureGymTrainsClientsLine,
  whereSessionsSentence,
} from '@/lib/local-seo'
import { bookingMessages, createWhatsAppLink } from '@/lib/whatsapp'

const pageUrl = 'https://www.asboxingfitness.com/about'

export const metadata: Metadata = {
  title: 'About Your Boxing Coach',
  description:
    'The coach behind AS Boxing & Fitness: 3x London Champion and active competitor, coaching 1-to-1 at Belvedere Boxing Club, Belvedere, English and Polish.',
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'About Your Boxing Coach | AS Boxing & Fitness',
    description:
      'The coach behind AS Boxing & Fitness: 3x London Champion and active competitor, coaching 1-to-1 at Belvedere Boxing Club.',
  },
}

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${pageUrl}#webpage`,
  url: pageUrl,
  name: 'About AS Boxing & Fitness',
  description:
    'The coach behind AS Boxing & Fitness: 3x London Champion and active competitor, coaching 1-to-1 at Belvedere Boxing Club, Belvedere.',
  about: { '@id': businessId },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.asboxingfitness.com/' },
      { '@type': 'ListItem', position: 2, name: 'About', item: pageUrl },
    ],
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <Navbar />
      <article className="mx-auto max-w-3xl px-4 pb-20 pt-36 sm:px-6 sm:pt-44">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span className="text-primary">About</span>
        </nav>
        <h1
          className="text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl"
          style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
        >
          About {businessName}
        </h1>
        <p className="mt-7 text-base leading-7 text-muted-foreground sm:text-lg">
          {businessName} is a personal trainer for boxing. Boxing sessions are at {businessAddressLine}. {coachCredentials} Coaching is in English and Polish. Sessions are by appointment.
        </p>

        <h2 className="mt-14 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Your coach: 3x London Champion and active competitor
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          {coachCredentials} The coaching is practical and adjusted to the person in the session. Read what clients have written in the <Link href="/#testimonials" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">client reviews</Link>.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          How sessions work
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          A boxing session at Belvedere Boxing Club is private and one-to-one, by appointment. Beginners are welcome and sparring is not required. You say what you want to work on in the boxing, and the hour follows that. Prices are on <Link href="/boxing-coaching-prices" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing personal training prices</Link>.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Coaching in English and Polish
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          Sessions are in English and Polish. The price does not change with the language. More detail is on <Link href="/boxing-coaching-english-polish" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">English and Polish boxing coaching</Link>.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Who sessions are for
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          People book for fitness, technique, a first lesson, a 2-to-1 hour, or a small group. Small groups (3+): from £90 per session for the whole group. Sessions for juniors are available too. The main service page is the <Link href="/" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">personal trainer in Bexley</Link>.
        </p>

        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Where we train
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          {whereSessionsSentence} {pureGymTrainsClientsLine}
        </p>
        <ul className="mt-6 space-y-3">
          <li><Link href="/boxing-coach-bexley" className="font-semibold underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing coach in Bexley</Link></li>
          <li><Link href="/boxing-coach-belvedere" className="font-semibold underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing coach in Belvedere</Link></li>
          <li><Link href="/boxing-personal-trainer-erith" className="font-semibold underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing personal trainer in Erith</Link></li>
          <li><Link href="/contact" className="font-semibold underline decoration-primary/60 underline-offset-4 hover:text-primary">contact and booking</Link></li>
        </ul>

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
      <Footer />
      <MobileBooking />
    </main>
  )
}
