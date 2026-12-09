import { getSiteCopy } from '@/content/site-copy'
import type { Locale } from '@/lib/i18n'
import { getHomepageFaqs } from '@/lib/homepage-faq'

export function Faq({ locale = 'en' }: { locale?: Locale }) {
  const copy = getSiteCopy(locale).faq
  const homepageFaqs = getHomepageFaqs(locale)
  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm">
            {copy.eyebrow}
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-4"
            style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
          >
            {copy.title}
          </h2>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {homepageFaqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <h3 className="text-lg font-semibold">{faq.question}</h3>
              <p className="max-w-3xl pt-3 leading-7 text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
