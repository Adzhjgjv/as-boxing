'use client'

import { useEffect } from 'react'
import { isWhatsAppHref, pagePath, siteLang, whatsAppTapLocation } from '@/lib/whatsapp-tap'

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, data?: Record<string, string>) => void
    }
  }
}

const RETRY_MS = 100
const RETRY_FOR_MS = 3000

export function WhatsAppTapTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const element = event.target instanceof Element ? event.target : null
      const anchor = element?.closest('a')
      if (!anchor || !isWhatsAppHref(anchor.href)) return

      const data = {
        page: pagePath(window.location.pathname),
        lang: siteLang(document.documentElement.lang, window.location.pathname),
        location: whatsAppTapLocation(anchor),
      }

      const send = () => {
        window.umami?.track('whatsapp_tap', data)
      }

      // umami.track posts with fetch keepalive and this listener never
      // calls preventDefault, so the WhatsApp link opens immediately.
      if (window.umami?.track) {
        send()
        return
      }

      const started = Date.now()
      const timer = window.setInterval(() => {
        if (window.umami?.track) {
          window.clearInterval(timer)
          send()
        } else if (Date.now() - started > RETRY_FOR_MS) {
          window.clearInterval(timer)
        }
      }, RETRY_MS)
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
