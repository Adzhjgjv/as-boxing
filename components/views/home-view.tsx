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
import { polishProfessionalServiceSchema } from '@/content/pl/business-schema'
import type { Locale } from '@/lib/i18n'
import { serializeJsonLd } from '@/lib/json-ld'
import { isTurnstileEnabled } from '@/lib/turnstile'
import { getHomepageFaqs } from '@/lib/homepage-faq'
import { professionalServiceSchema } from '@/lib/local-seo'

export function HomeView({ locale = 'en' }: { locale?: Locale }) {
  const homepageFaqs = getHomepageFaqs(locale)
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    ...(locale === 'pl' ? polishProfessionalServiceSchema() : professionalServiceSchema()),
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(locale === 'pl' ? { inLanguage: 'pl' } : {}),
    mainEntity: homepageFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          locale === 'pl'
            ? faq.answer
            : faq.answer.replaceAll('PureGym Erith', 'a gym in Erith').replaceAll('PureGym', 'the gym'),
      },
    })),
  }

  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(locale, faqSchema) }} />
      <link rel="preload" as="image" href="/image.avif" type="image/avif" fetchPriority="high" />
      <Navbar locale={locale} />
      <Hero locale={locale} />
      <Services locale={locale} />
      <About locale={locale} />
      <Achievements locale={locale} />
      <Pricing locale={locale} />
      <AreasServed locale={locale} />
      <Testimonials locale={locale} />
      <Gallery locale={locale} />
      <Faq locale={locale} />
      <Contact locale={locale} turnstile={isTurnstileEnabled()} />
      <Footer locale={locale} />
      <MobileBooking locale={locale} />
    </main>
  )
}
