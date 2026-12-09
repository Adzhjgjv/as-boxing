'use client'

import { useRef, useState } from 'react'

import { enquiryErrorMessage, whatsAppFallbackCodes } from '@/lib/enquiry-errors'
import { ENQUIRY_OK_KEY, ENQUIRY_TX_KEY } from '@/lib/google-public'
import { localizedPath, type Locale } from '@/lib/i18n'
import { getSiteCopy } from '@/content/site-copy'

export type EnquiryFields = {
  name: string
  phone: string
  message: string
  company: string
  turnstileToken: string
  email?: string
}

function goToThankYou(locale: Locale, token: string | null) {
  if (!token) {
    try {
      sessionStorage.setItem(ENQUIRY_OK_KEY, String(Date.now()))
      sessionStorage.setItem(ENQUIRY_TX_KEY, crypto.randomUUID())
    } catch {
      /* the guard will send a direct visit home */
    }
  }
  const path = localizedPath(locale, '/thank-you')
  window.location.assign(token ? `${path}?token=${encodeURIComponent(token)}` : path)
}

export function useEnquirySubmit(locale: Locale) {
  const startedAt = useRef(0)
  if (typeof window !== 'undefined' && startedAt.current === 0) {
    startedAt.current = Date.now()
  }

  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [code, setCode] = useState('')

  async function submit(fields: EnquiryFields) {
    setStatus('sending')
    setMessage('')
    setCode('')

    const payload: Record<string, unknown> = {
      name: fields.name,
      phone: fields.phone,
      message: fields.message,
      company: fields.company,
      startedAt: startedAt.current,
      turnstileToken: fields.turnstileToken,
    }
    if (fields.email !== undefined) payload.email = fields.email

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; token?: unknown; code?: unknown; error?: unknown }
      if (response.ok && data.ok === true) {
        const token = typeof data.token === 'string' && data.token ? data.token : null
        goToThankYou(locale, token)
        return
      }

      const nextCode = typeof data.code === 'string' ? data.code : ''
      const mapped = enquiryErrorMessage(locale, nextCode)
      const fallback = getSiteCopy(locale).contact.error
      setStatus('error')
      setCode(nextCode)
      setMessage(mapped ?? (locale === 'en' && typeof data.error === 'string' ? data.error : fallback))
    } catch {
      setStatus('error')
      setCode('')
      setMessage(getSiteCopy(locale).contact.error)
    }
  }

  return {
    status,
    message,
    showWhatsApp: whatsAppFallbackCodes(code),
    submit,
  }
}
