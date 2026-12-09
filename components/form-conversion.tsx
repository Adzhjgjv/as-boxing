'use client'

import { useEffect } from 'react'

import { readConsent } from '@/lib/consent'
import { CONSENT_EVENT, googleFormLabel, googleTagId } from '@/lib/google-public'

export function FormConversion({ transactionId }: { transactionId: string }) {
  useEffect(() => {
    if (!googleTagId || !googleFormLabel || !transactionId) return

    const fire = () => {
      if (readConsent() !== 'granted') return
      if (typeof window.gtag !== 'function') return
      const key = `asb_form_conv_${transactionId}`
      try {
        if (sessionStorage.getItem(key)) return
        sessionStorage.setItem(key, '1')
      } catch {
        return
      }
      window.gtag('event', 'conversion', {
        send_to: `${googleTagId}/${googleFormLabel}`,
        transaction_id: transactionId,
      })
    }

    fire()
    window.addEventListener(CONSENT_EVENT, fire)
    return () => window.removeEventListener(CONSENT_EVENT, fire)
  }, [transactionId])

  return null
}
