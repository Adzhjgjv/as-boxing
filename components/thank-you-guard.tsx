'use client'

import { useEffect, useState } from 'react'

import { ThankYouView } from '@/components/views/thank-you-view'
import { ENQUIRY_OK_KEY, ENQUIRY_TX_KEY } from '@/lib/google-public'
import { localizedPath, type Locale } from '@/lib/i18n'

const MAX_AGE_MS = 15 * 60 * 1000

export function ThankYouGuard({ locale }: { locale: Locale }) {
  const [transactionId, setTransactionId] = useState<string | null>(null)

  useEffect(() => {
    let stamp = Number.NaN
    let tx = ''
    try {
      stamp = Number(sessionStorage.getItem(ENQUIRY_OK_KEY))
      tx = sessionStorage.getItem(ENQUIRY_TX_KEY) ?? ''
      sessionStorage.removeItem(ENQUIRY_OK_KEY)
      sessionStorage.removeItem(ENQUIRY_TX_KEY)
    } catch {
      stamp = Number.NaN
    }

    const fresh = Number.isFinite(stamp) && Date.now() - stamp < MAX_AGE_MS && stamp <= Date.now() + 60_000
    if (!fresh) {
      window.location.replace(localizedPath(locale, '/'))
      return
    }
    setTransactionId(tx || 'session')
  }, [locale])

  if (!transactionId) return null
  return <ThankYouView locale={locale} transactionId={transactionId} />
}
