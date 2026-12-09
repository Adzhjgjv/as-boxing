import type { Metadata } from 'next'
import { PictureImage } from '@/components/picture-image'
import Link from 'next/link'
import { Check, MapPin, MessageCircle, ShieldCheck, Target } from 'lucide-react'

import { Footer } from '@/components/footer'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { Pricing } from '@/components/pricing'
import { businessAddressLine, businessId, coachCredentials, priceSummary, sessionOffers, whereSessionsSentence } from '@/lib/local-seo'
import { bookingMessages, createWhatsAppLink } from '@/lib/whatsapp'

const pageUrl = 'https://www.asboxingfitness.com/boxing-coach-belvedere'

export const metadata: Metadata = {
  title: 'Boxing Coach Belvedere',
  description:
    'Private 1-to-1 boxing coaching at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA, with a 3x London Champion and active competitor. From £50.',
  alternates: {
    canonical: '/boxing-coach-belvedere',
  },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'Boxing Coach Belvedere | AS Boxing & Fitness',
    description:
      'Private 1-to-1 boxing coaching at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA, with a 3x London Champion and active competitor. From £50.',
    images: [
      {
        url: '/image.webp',
        width: 1146,
        height: 572,
        alt: 'Boxing in competition for AS Boxing & Fitness',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Boxing Coach Belvedere | AS Boxing & Fitness',
    description:
      'Private 1-to-1 boxing coaching at Belvedere Boxing Club, Belvedere, with a 3x London Champion. From £50.',
    images: ['/image.webp'],
  },
}

const coachingBenefits = [
  'A full 60-minute one-to-one session built around your level and goal',
  'Technique, pads, movement and boxing fitness — not a generic circuit class',
  'Coaching from an active competitive boxer with 40+ fights',
  'Beginner-friendly, with no pressure to spar',
]

const faqs = [
  {
    question: 'Do I need boxing experience?',
    answer:
      'No. Sessions are suitable for complete beginners as well as people who already train. Your first session starts at your level and focuses on the skills, fitness or confidence you want to build.',
  },
  {
    question: 'How much is a session?',
    answer: priceSummary,
  },
  {
    question: 'Where does the coaching take place?',
    answer: whereSessionsSentence,
  },
  {
    question: 'Is this suitable if I am coming from Bexley or Erith?',
    answer:
      'Yes. Clients come from Belvedere, Bexley and Erith. Message on WhatsApp to check a time.',
  },
  {
    question: 'How much is a 2-to-1 session?',
    answer:
      'A 2-to-1 session is £70 per hour. Small groups (3+): from £90 per session for the whole group. Sessions for juniors are also available. No age range or junior price is listed, so message on WhatsApp to ask.',
  },
  {
    question: 'Is there parking?',
    answer: 'Free parking is available at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA.',
  },
  {
    question: 'Who coaches the sessions?',
    answer: `${coachCredentials} Coaching is in English and Polish.`,
  },
  {
    question: 'What qualifications does the coach have?',
    answer:
      'Your coach is a Level 3 Personal Trainer and a GB Boxing Tutor, and is fully insured. Your coach is a 3x London Champion and an active competitive boxer with 40+ fights.',
  },
  {
    question: 'What should I bring to my first session?',
    answer:
      'Wear comfortable training clothes and trainers, and bring water. If you have gloves or hand wraps, bring them along; if not, ask on WhatsApp before your session and your coach will confirm what you need.',
  },
]

const localCoachingSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: 'Boxing Coach Belvedere',
      serviceType: 'Boxing personal training',
      description:
        'Private 1-to-1 boxing coaching at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA.',
      url: pageUrl,
      provider: { '@id': businessId },
      areaServed: { '@type': 'City', name: 'Belvedere' },
      offers: sessionOffers,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.asboxingfitness.com/' },
        { '@type': 'ListItem', position: 2, name: 'Boxing Coach Belvedere', item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
}

export default function BoxingCoachBelvederePage() {
  const bookFirstSession = createWhatsAppLink(bookingMessages.belvedereCoaching)

  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localCoachingSchema) }}
      />
      <link rel="preload" as="image" href="/image.avif" type="image/avif" fetchPriority="high" />
      <Navbar />

      <section className="relative overflow-hidden border-b border-border pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(173,22,37,0.28),transparent_42%),linear-gradient(to_bottom,rgba(0,0,0,0.1),rgba(0,0,0,0.72))]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 sm:pb-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-8 lg:pb-28">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Belvedere, Bexley
            </p>
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <Link href="/" className="hover:text-primary">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-primary">Boxing Coach Belvedere</span>
            </nav>
            <h1
              className="max-w-2xl text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl"
              style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
            >
              Boxing Coach Belvedere
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              AS Boxing &amp; Fitness coaches at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. {coachCredentials} Coaching is in English and Polish. {whereSessionsSentence} Beginners are welcome and sparring is not required. {priceSummary}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={bookFirstSession}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Ask about your first session
              </a>
              <a
                href="#pricing"
                className="inline-flex min-h-14 items-center justify-center border border-border px-6 py-4 text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                View private coaching prices
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">60-minute 1-to-1 session · £50 · Appointment-based availability</p>
          </div>

          <div className="relative mx-auto w-full max-w-xl overflow-hidden border border-border bg-card shadow-2xl">
            <PictureImage
              webpSrc="/image.webp"
              avifSrc="/image.avif"
              alt="Boxing in competition"
              width={1146}
              height={572}
              className="aspect-[1.55/1] h-full w-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-5 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Coached by a competitor</p>
              <p className="mt-2 text-lg font-semibold text-white">3x London Champion · No. 2 in England 2023 · 40+ fights · King of the Ring, Sweden</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Private boxing training</p>
            <h2
              className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl"
              style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
            >
              Not a generic class. A session designed for your goal.
            </h2>
          </div>
          <div className="space-y-6 text-base leading-7 text-muted-foreground sm:text-lg">
            <p>
              AS Boxing &amp; Fitness is for people who want focused coaching, whether you are putting on gloves for the first time, building <Link href="/boxing-fitness-belvedere" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing fitness in Belvedere</Link> or improving your technique with <Link href="/one-to-one-boxing-coaching" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">1-to-1 boxing coaching</Link>. <Link href="/boxing-for-beginners-belvedere" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing for beginners in Belvedere</Link> uses the same private format. See <Link href="/boxing-coaching-prices" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing personal training prices</Link> and <Link href="/boxing-padwork-training" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing padwork training</Link>.
            </p>
            <p>
              Clients come from Belvedere, Bexley and Erith. You book a private boxing appointment on WhatsApp, and the hour follows your goal. See the <Link href="/" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">personal trainer in Bexley</Link>. Gym personal training is also available in Erith. See a <Link href="/personal-trainer-erith" className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">personal trainer in Erith</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/30 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">What to expect</p>
            <h2
              className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl"
              style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
            >
              Personal coaching from the first bell.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {coachingBenefits.map((benefit) => (
              <div key={benefit} className="flex gap-4 border border-border bg-card p-5 sm:p-6">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <p className="leading-7 text-muted-foreground">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Pricing />

      <section className="border-y border-border bg-secondary/30 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Belvedere base, Bexley and Erith catchment</p>
            <h2
              className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl"
              style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
            >
              Private boxing coaching based in Belvedere.
            </h2>
            <p className="mt-6 max-w-xl leading-7 text-muted-foreground">
              {whereSessionsSentence} Free parking is available at {businessAddressLine}.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=66+Gilbert+Rd%2C+Belvedere%2C+DA17+5DA&travelmode=driving"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-border px-5 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Get directions
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-border px-5 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
              >
                contact and booking
              </Link>
            </div>
          </div>
          <div className="border border-border bg-card p-6 sm:p-8">
            <div className="flex gap-4">
              <Target className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-bold uppercase" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>Who this is for</h3>
                <p className="mt-2 leading-7 text-muted-foreground">Adults looking for individual attention, a flexible appointment and a session tailored to a real goal — from learning the basics to building ring skills and boxing fitness.</p>
              </div>
            </div>
            <div className="mt-6 flex gap-4 border-t border-border pt-6">
              <ShieldCheck className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-bold uppercase" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>Beginner-friendly by design</h3>
                <p className="mt-2 leading-7 text-muted-foreground">No previous experience is needed. You can ask questions before you book and start at a pace that is right for you.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Other areas</p>
          <h2
            className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl"
            style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
          >
            Other areas we serve
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            <li><Link href="/boxing-coach-bexley" className="font-semibold leading-7 text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">boxing coach in Bexley</Link></li>
            <li><Link href="/about" className="font-semibold leading-7 text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">about your coach</Link></li>
          </ul>
        </div>
      </section>

      <section id="faq" className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Frequently asked questions</p>
            <h2
              className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl"
              style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
            >
              Before your first session
            </h2>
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
            <a
              href={bookFirstSession}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Message on WhatsApp
            </a>
            <p className="mt-4 text-sm text-muted-foreground">Ask about availability, your goal or what to bring before you book.</p>
          </div>
        </div>
      </section>

      <Footer />
      <MobileBooking />
    </main>
  )
}
