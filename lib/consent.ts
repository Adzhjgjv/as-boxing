import {
  CONSENT_COOKIE,
  CONSENT_EVENT,
  CONSENT_MAX_AGE,
  CONSENT_STORAGE_KEY,
  type ConsentChoice,
} from '@/lib/google-public'

export function readConsent(): ConsentChoice | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=(granted|denied)`))
  if (match?.[1] === 'granted' || match?.[1] === 'denied') return match[1]
  try {
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (stored === 'granted' || stored === 'denied') return stored
  } catch {
    /* storage unavailable */
  }
  return null
}

export function writeConsent(choice: ConsentChoice) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${choice}; Path=/; Max-Age=${CONSENT_MAX_AGE}; SameSite=Lax${secure}`
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice)
  } catch {
    /* storage unavailable */
  }
}

export function applyConsent(choice: ConsentChoice) {
  const update = {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  }
  window.gtag?.('consent', 'update', update)
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }))
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}
