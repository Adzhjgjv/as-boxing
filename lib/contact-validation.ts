import type { EnquiryCode } from '@/lib/enquiry-errors'

export const MIN_SUBMIT_MS = 3000
export const MAX_SUBMIT_AGE_MS = 24 * 60 * 60 * 1000
export const CLOCK_SKEW_MS = 5 * 60 * 1000
export const MAX_FIELD_CHARS = 5000

export type ValidContact = {
  ok: true
  name: string
  email: string
  phone: string
  message: string
  turnstileToken: string
}

export type InvalidContact = { ok: false; code: EnquiryCode }

export function stripHtml(value: string): string {
  let out = value.replace(/\0/g, '')
  for (let i = 0; i < 4; i += 1) {
    const next = out.replace(/<[^>]*>/g, '')
    if (next === out) break
    out = next
  }
  return out.replace(/[<>]/g, '')
}

/** UK numbers, or an international number with +, 00, or a country code. */
export function isAcceptablePhone(value: string): boolean {
  const compact = value.replace(/[\s().-]/g, '')
  if (/^(?:\+44|0044)[1-9]\d{8,11}$/.test(compact)) return true
  if (/^0[1-9]\d{8,11}$/.test(compact)) return true
  if (/^\+[1-9]\d{7,14}$/.test(compact)) return true
  if (/^00[1-9]\d{7,14}$/.test(compact)) return true
  if (/^[1-9]\d{9,14}$/.test(compact)) return true
  return false
}

function isEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function asRecord(input: unknown): Record<string, unknown> | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  return input as Record<string, unknown>
}

function rawString(value: unknown): string | null {
  if (typeof value !== 'string') return null
  if (value.length > MAX_FIELD_CHARS) return null
  return value
}

export function validateContact(input: unknown, now = Date.now()): ValidContact | InvalidContact {
  const record = asRecord(input)
  if (!record) return { ok: false, code: 'invalid' }

  const company = record.company
  if (company !== undefined && company !== null && String(company).trim() !== '') {
    return { ok: false, code: 'invalid' }
  }

  const startedRaw = record.startedAt
  const started = typeof startedRaw === 'number' ? startedRaw : typeof startedRaw === 'string' ? Number(startedRaw) : Number.NaN
  if (!Number.isFinite(started)) return { ok: false, code: 'too_fast' }
  if (started > now + CLOCK_SKEW_MS) return { ok: false, code: 'invalid' }
  const elapsed = now - started
  if (elapsed < MIN_SUBMIT_MS) return { ok: false, code: 'too_fast' }
  if (elapsed > MAX_SUBMIT_AGE_MS) return { ok: false, code: 'stale' }

  const nameRaw = rawString(record.name)
  if (nameRaw === null) return { ok: false, code: 'invalid_name' }
  const name = stripHtml(nameRaw).replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim()
  if (name.length < 2 || name.length > 80) return { ok: false, code: 'invalid_name' }

  const messageRaw = rawString(record.message)
  if (messageRaw === null) return { ok: false, code: 'invalid_message' }
  const message = stripHtml(messageRaw).replace(/\r\n/g, '\n').trim()
  if (message.length < 1 || message.length > 2000) return { ok: false, code: 'invalid_message' }

  const emailKey = Object.prototype.hasOwnProperty.call(record, 'email')
  let email = ''
  if (emailKey) {
    const emailRaw = rawString(record.email)
    if (emailRaw === null) return { ok: false, code: 'invalid_email' }
    email = stripHtml(emailRaw).trim()
    if (!isEmail(email)) return { ok: false, code: 'invalid_email' }
  }

  const phoneKey = Object.prototype.hasOwnProperty.call(record, 'phone')
  let phone = ''
  if (phoneKey) {
    const phoneRaw = rawString(record.phone)
    if (phoneRaw === null) return { ok: false, code: 'invalid_phone' }
    phone = stripHtml(phoneRaw).trim()
  }

  if (phone) {
    if (!isAcceptablePhone(phone)) return { ok: false, code: 'invalid_phone' }
  } else if (!email) {
    return { ok: false, code: 'invalid_phone' }
  }

  const tokenRaw = record.turnstileToken
  const turnstileToken = typeof tokenRaw === 'string' ? tokenRaw.trim().slice(0, 2048) : ''

  return { ok: true, name, email, phone, message, turnstileToken }
}
