import { MessageCircle } from 'lucide-react'

import { Footer } from '@/components/footer'
import { FormConversion } from '@/components/form-conversion'
import { MobileBooking } from '@/components/mobile-booking'
import { Navbar } from '@/components/navbar'
import { googleFormLabel, googleTagId } from '@/lib/google-public'
import type { Locale } from '@/lib/i18n'
import { createWhatsAppLink } from '@/lib/whatsapp'

export function ThankYouView({ locale = 'en', transactionId }: { locale?: Locale; transactionId: string }) {
  const pl = locale === 'pl'
  const message = pl ? 'Cześć Adam, wysyłam zapytanie ze strony.' : 'Hi Adam, I’ve just sent an enquiry on the website.'
  const href = createWhatsAppLink(message)

  return (
    <main className="min-h-screen pb-16 lg:pb-0">
      <Navbar locale={locale} />
      <section className="mx-auto max-w-3xl px-4 pb-20 pt-36 sm:px-6 sm:pt-44">
        <h1 className="text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
          {pl ? 'Dzięki' : 'Thank you'}
        </h1>
        <p className="mt-7 text-lg leading-8 text-muted-foreground">
          {pl ? 'Adam odezwie się wkrótce.' : 'Adam will reply soon.'}
        </p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-wa-location="thank-you"
          className="mt-8 inline-flex min-h-14 items-center justify-center gap-2 bg-[#25D366] px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:bg-[#25D366]/90"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {pl ? 'Napisz na WhatsAppie' : 'Message on WhatsApp'}
        </a>
      </section>
      {googleTagId && googleFormLabel ? <FormConversion transactionId={transactionId} /> : null}
      <Footer locale={locale} />
      <MobileBooking locale={locale} />
    </main>
  )
}
