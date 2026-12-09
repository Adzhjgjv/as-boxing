import type { Metadata } from 'next'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

import { AreasServed } from '@/components/areas-served'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { businessAddressLine, businessId, businessName, businessPhoneDisplay } from '@/lib/local-seo'
import { bookingMessages, createWhatsAppLink } from '@/lib/whatsapp'

const pageUrl = 'https://www.asboxingfitness.com/contact'

export const metadata: Metadata = {
  title: 'Contact and Book a Session',
  description:
    'Book boxing personal training with AS Boxing & Fitness, Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. WhatsApp or call 07946 497738.',
  alternates: { canonical: '/contact' },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'Contact and Book a Session | AS Boxing & Fitness',
    description:
      'Book boxing personal training with AS Boxing & Fitness, Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. WhatsApp or call 07946 497738.',
  },
}

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${pageUrl}#webpage`,
  url: pageUrl,
  name: 'Contact AS Boxing & Fitness',
  about: { '@id': businessId },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.asboxingfitness.com/' },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: pageUrl },
    ],
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <Navbar />
      <section className="mx-auto max-w-3xl px-4 pb-4 pt-36 sm:px-6 sm:pt-44">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span className="text-primary">Contact</span>
        </nav>
        <h1
          className="text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl"
          style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
        >
          Contact {businessName}
        </h1>
        <p className="mt-7 text-base leading-7 text-muted-foreground sm:text-lg">
          Book a session at {businessAddressLine}. Call {businessPhoneDisplay} or message on WhatsApp. The <Link href="/" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">personal trainer in Bexley</Link> page explains the service, and <Link href="/boxing-coaching-prices" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing personal training prices</Link> lists every package.
        </p>
        <h2 className="mt-12 text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          Book on WhatsApp
        </h2>
        <p className="mt-4 leading-7 text-muted-foreground">
          WhatsApp is the booking channel. Tell your coach your goal and when you can train. You can also read the <Link href="/boxing-training-faq" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing training FAQ</Link> or <Link href="/first-boxing-session" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">your first boxing session</Link> before you message. More about the coach is on <Link href="/about" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">about your coach</Link>.
        </p>
        <a
          href={createWhatsAppLink(bookingMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Book on WhatsApp
        </a>
      </section>
      <Contact showIntro={false} />
      <AreasServed />
      <Footer />
      <MobileBooking />
    </main>
  )
}
