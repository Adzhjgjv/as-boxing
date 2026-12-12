import type { Locale } from '@/lib/i18n'

export const enquiryCodes = [
  'invalid',
  'invalid_name',
  'invalid_email',
  'invalid_phone',
  'invalid_message',
  'too_fast',
  'stale',
  'rate_limited',
  'turnstile',
  'email_unconfigured',
  'send_failed',
] as const

export type EnquiryCode = (typeof enquiryCodes)[number]

const en: Record<EnquiryCode, string> = {
  invalid: 'Please check the form and try again.',
  invalid_name: 'Please enter your name (2–80 characters).',
  invalid_email: 'Please enter a valid email address.',
  invalid_phone: 'Please enter a valid UK or international phone number.',
  invalid_message: 'Please enter a message (up to 2000 characters).',
  too_fast: 'Please wait a few seconds and try again.',
  stale: 'Refresh the page and send the form again.',
  rate_limited: 'Too many messages from this connection. Please use WhatsApp.',
  turnstile: 'Please complete the spam check and try again.',
  email_unconfigured: "This form can't send email right now. Please message on WhatsApp instead.",
  send_failed: 'We could not send your message. Please try WhatsApp or email instead.',
}

const pl: Record<EnquiryCode, string> = {
  invalid: 'Sprawdź formularz i spróbuj jeszcze raz.',
  invalid_name: 'Wpisz imię (od 2 do 80 znaków).',
  invalid_email: 'Wpisz poprawny adres e-mail.',
  invalid_phone: 'Wpisz poprawny numer telefonu, brytyjski albo zagraniczny.',
  invalid_message: 'Wpisz wiadomość (do 2000 znaków).',
  too_fast: 'Odczekaj kilka sekund i spróbuj jeszcze raz.',
  stale: 'Odśwież stronę i wyślij formularz jeszcze raz.',
  rate_limited: 'Za dużo wiadomości z tego połączenia. Napisz na WhatsAppie.',
  turnstile: 'Dokończ sprawdzenie antyspamowe i spróbuj jeszcze raz.',
  email_unconfigured: 'Ten formularz nie może teraz wysłać e-maila. Napisz na WhatsAppie.',
  send_failed: 'Nie udało się wysłać wiadomości. Napisz na WhatsAppie albo wyślij e-mail.',
}

export function isEnquiryCode(value: string): value is EnquiryCode {
  return (enquiryCodes as readonly string[]).includes(value)
}

export function enquiryErrorMessage(locale: Locale, code: string | undefined): string | null {
  if (!code || !isEnquiryCode(code)) return null
  return locale === 'pl' ? pl[code] : en[code]
}

export function whatsAppFallbackCodes(code: string | undefined): boolean {
  return code === 'email_unconfigured' || code === 'send_failed' || code === 'rate_limited'
}
