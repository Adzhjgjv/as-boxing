'use client'

import { useEffect, useId, useRef } from 'react'

import { turnstileSiteKey } from '@/lib/google-public'

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: Record<string, unknown>) => string
      remove: (widgetId: string) => void
    }
  }
}

export function HoneypotField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const id = useId()
  return (
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <label htmlFor={id}>Company</label>
      <input
        id={id}
        name="company"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}

export function TurnstileField({ enabled, onToken }: { enabled: boolean; onToken: (token: string) => void }) {
  const holder = useRef<HTMLDivElement>(null)
  const onTokenRef = useRef(onToken)
  onTokenRef.current = onToken
  const active = enabled && Boolean(turnstileSiteKey)

  useEffect(() => {
    if (!active || !holder.current) return

    let widgetId = ''
    let timer = 0
    let cancelled = false

    const mount = () => {
      if (cancelled || widgetId || !holder.current || !window.turnstile) return
      widgetId = window.turnstile.render(holder.current, {
        sitekey: turnstileSiteKey,
        theme: 'dark',
        callback: (token: string) => onTokenRef.current(token),
        'expired-callback': () => onTokenRef.current(''),
        'error-callback': () => onTokenRef.current(''),
      })
    }

    if (window.turnstile) {
      mount()
    } else {
      const src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
      if (!document.querySelector(`script[src="${src}"]`)) {
        const script = document.createElement('script')
        script.src = src
        script.async = true
        script.defer = true
        document.head.appendChild(script)
      }
      timer = window.setInterval(() => {
        if (window.turnstile) {
          window.clearInterval(timer)
          mount()
        }
      }, 200)
    }

    return () => {
      cancelled = true
      if (timer) window.clearInterval(timer)
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [active])

  if (!active) return null
  return <div ref={holder} className="min-h-16" />
}
