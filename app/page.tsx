import type { Metadata } from 'next'

import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Services } from '@/components/services'
import { Achievements } from '@/components/achievements'
import { Testimonials } from '@/components/testimonials'
import { Pricing } from '@/components/pricing'
import { Gallery } from '@/components/gallery'
import { Contact } from '@/components/contact'
import { AreasServed } from '@/components/areas-served'
import { Faq } from '@/components/faq'
import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { homepageFaqs } from '@/lib/homepage-faq'
import { professionalServiceSchema } from '@/lib/local-seo'

const homepageTitle = 'Personal Trainer Bexley | AS Boxing & Fitness'

export const metadata: Metadata = {
  title: {
    absolute: homepageTitle,
  },
  description:
    'Personal trainer for Bexley: strength, fat loss and beginner sessions at a gym in Erith, and boxing at Belvedere Boxing Club. From £50. Book on WhatsApp.',
  openGraph: {
    title: homepageTitle,
    description:
      'Personal trainer for Bexley: strength, fat loss and beginner sessions at a gym in Erith, and boxing at Belvedere Boxing Club. From £50. Book on WhatsApp.',
  },
  twitter: {
    title: homepageTitle,
    description:
      'Personal trainer for Bexley: strength, fat loss and beginner sessions at a gym in Erith, and boxing at Belvedere Boxing Club. From £50. Book on WhatsApp.',
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  ...professionalServiceSchema(),
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homepageFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer.replaceAll('PureGym Erith', 'a gym in Erith').replaceAll('PureGym', 'the gym'),
    },
  })),
}

export default function Home() {
  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <link rel="preload" as="image" href="/image.avif" type="image/avif" fetchPriority="high" />
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Achievements />
      <Pricing />
      <AreasServed />
      <Testimonials />
      <Gallery />
      <Faq />
      <Contact />
      <Footer />
      <MobileBooking />
    </main>
  )
}
