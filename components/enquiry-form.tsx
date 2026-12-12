'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Send } from 'lucide-react'

import { useEnquirySubmit } from '@/components/enquiry-submit'
import { HoneypotField, TurnstileField } from '@/components/form-protection'
import { localizedPath, type Locale } from '@/lib/i18n'
import { createWhatsAppLink, getBookingMessages } from '@/lib/whatsapp'

const fieldClass =
  'w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors'

export function EnquiryForm({ locale = 'en', turnstile = false }: { locale?: Locale; turnstile?: boolean }) {
  const pl = locale === 'pl'
  const { status, message, showWhatsApp, submit } = useEnquirySubmit(locale)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [text, setText] = useState('')
  const [company, setCompany] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const whatsapp = createWhatsAppLink(getBookingMessages(locale).general)

  return (
    <section aria-labelledby="quick-enquiry-heading">
      <h2
        id="quick-enquiry-heading"
        className="text-3xl font-bold uppercase tracking-tight sm:text-4xl"
        style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
      >
        {pl ? 'Wyślij zapytanie' : 'Send a quick enquiry'}
      </h2>
      <form
        className="mt-6 max-w-xl space-y-5"
        onSubmit={(event) => {
          event.preventDefault()
          void submit({ name, phone, message: text, company, turnstileToken })
        }}
      >
        <HoneypotField value={company} onChange={setCompany} />
        <div>
          <label htmlFor="enquiry-name" className="mb-2 block text-sm font-medium text-foreground">
            {pl ? 'Imię' : 'Name'}
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
            placeholder={pl ? 'Twoje imię' : 'Your name'}
          />
        </div>
        <div>
          <label htmlFor="enquiry-phone" className="mb-2 block text-sm font-medium text-foreground">
            {pl ? 'Telefon' : 'Phone'}
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={fieldClass}
            placeholder="07XXX XXXXXX"
          />
        </div>
        <div>
          <label htmlFor="enquiry-message" className="mb-2 block text-sm font-medium text-foreground">
            {pl ? 'Wiadomość' : 'Message'}
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            required
            minLength={1}
            maxLength={2000}
            rows={5}
            value={text}
            onChange={(event) => setText(event.target.value)}
            className={`${fieldClass} resize-none`}
            placeholder={pl ? 'Napisz, o co chcesz zapytać.' : 'Write a short message.'}
          />
        </div>
        <TurnstileField enabled={turnstile} onToken={setTurnstileToken} />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex min-h-14 w-full items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? (pl ? 'Wysyłam...' : 'Sending...') : pl ? 'Wyślij' : 'Send'}
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
        {message ? (
          <p role="status" aria-live="polite" className="text-sm text-destructive">
            {message}{' '}
            {showWhatsApp ? (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                WhatsApp
              </a>
            ) : null}
          </p>
        ) : null}
        <p className="text-sm leading-6 text-muted-foreground">
          {pl ? 'Imię, telefon i wiadomość służą tylko do odpowiedzi. ' : 'Your name, phone and message are used only to reply. '}
          <Link href={localizedPath(locale, '/privacy')} className="underline decoration-primary/60 underline-offset-4 hover:text-primary">
            {pl ? 'Informacja o prywatności' : 'Privacy notice'}
          </Link>
          .
        </p>
      </form>
    </section>
  )
}
