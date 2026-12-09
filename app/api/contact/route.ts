import { NextResponse } from 'next/server'

import { validateContact } from '@/lib/contact-validation'
import { enquiryErrorMessage, type EnquiryCode } from '@/lib/enquiry-errors'
import { signFormToken } from '@/lib/form-token'
import { clientIp, rateLimit } from '@/lib/rate-limit'
import { turnstileConfigured, verifyTurnstile } from '@/lib/turnstile'
import { turnstileSiteKey } from '@/lib/google-public'

const CONTACT_EMAIL = 'adamsipika6@gmail.com'

export const runtime = 'nodejs'

function fail(status: number, code: EnquiryCode, headers?: HeadersInit) {
  return NextResponse.json(
    { code, error: enquiryErrorMessage('en', code) },
    { status, headers },
  )
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export async function POST(request: Request) {
  const length = Number(request.headers.get('content-length') ?? 0)
  if (Number.isFinite(length) && length > 20_000) {
    return fail(400, 'invalid')
  }

  const ip = clientIp(request)
  const limit = rateLimit(ip)
  if (!limit.ok) {
    return fail(429, 'rate_limited', { 'Retry-After': String(limit.retryAfter) })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return fail(400, 'invalid')
  }

  const parsed = validateContact(payload)
  if (!parsed.ok) return fail(400, parsed.code)

  const secret = process.env.TURNSTILE_SECRET_KEY
  if (turnstileConfigured(turnstileSiteKey, secret)) {
    const passed = await verifyTurnstile(secret!.trim(), parsed.turnstileToken, ip)
    if (!passed) return fail(400, 'turnstile')
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    console.warn('[contact] RESEND_API_KEY is not set. Enquiry was not emailed.')
    return fail(503, 'email_unconfigured')
  }

  const fromAddress = process.env.CONTACT_FROM_EMAIL?.trim() || 'AS Boxing & Fitness <onboarding@resend.dev>'
  const html = `
    <h2>New enquiry from the AS Boxing &amp; Fitness website</h2>
    <p><strong>Name:</strong> ${escapeHtml(parsed.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(parsed.email || 'Not provided')}</p>
    <p><strong>Phone:</strong> ${escapeHtml(parsed.phone || 'Not provided')}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(parsed.message).replace(/\n/g, '<br />')}</p>
  `

  const emailBody: Record<string, unknown> = {
    from: fromAddress,
    to: [CONTACT_EMAIL],
    subject: `New enquiry from ${parsed.name}`,
    html,
  }
  if (parsed.email) emailBody.reply_to = parsed.email

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailBody),
    })

    if (!response.ok) {
      const detail = await response.text()
      console.error('[contact] Email provider error:', detail)
      return fail(502, 'send_failed')
    }
  } catch (error) {
    console.error('[contact] Unexpected error sending email:', error)
    return fail(502, 'send_failed')
  }

  const tokenSecret = process.env.FORM_TOKEN_SECRET?.trim()
  const token = tokenSecret ? signFormToken(tokenSecret) : null
  return NextResponse.json({ ok: true, token })
}
