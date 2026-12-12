'use client'

import { useEffect } from 'react'

import { readConsent } from '@/lib/consent'
import { googleCallLabel, googleTagId } from '@/lib/google-public'
import { businessPhoneTel } from '@/lib/local-seo'

function isBusinessCall(href: string): boolean {
  const digits = href.replace(/\D/g, '')
  const expected = businessPhoneTel.replace(/\D/g, '')
  return digits === expected || digits === `0${expected.slice(2)}` || digits === `00${expected}`
}

export function PhoneCallConversion() {
  useEffect(() => {
    if (!googleTagId || !googleCallLabel) return

    const onClick = (event: MouseEvent) => {
      const element = event.target instanceof Element ? event.target : null
      const anchor = element?.closest('a[href^="tel:"]')
      if (!(anchor instanceof HTMLAnchorElement)) return
      if (!isBusinessCall(anchor.href)) return
      if (readConsent() !== 'granted') return
      window.gtag?.('event', 'conversion', { send_to: `${googleTagId}/${googleCallLabel}` })
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
