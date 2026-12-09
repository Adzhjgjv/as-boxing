import { turnstileSiteKey } from '@/lib/google-public'

export function turnstileConfigured(siteKey: string | undefined, secret: string | undefined): boolean {
  return Boolean(siteKey?.trim() && secret?.trim())
}

/** Server only. Do not import this from a client component: it reads the secret. */
export function isTurnstileEnabled(): boolean {
  return turnstileConfigured(turnstileSiteKey, process.env.TURNSTILE_SECRET_KEY)
}

export async function verifyTurnstile(secret: string, token: string, ip: string): Promise<boolean> {
  if (!token) return false

  const body = new URLSearchParams()
  body.set('secret', secret)
  body.set('response', token)
  if (ip && ip !== 'unknown') body.set('remoteip', ip)

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
    if (!response.ok) return false
    const data = (await response.json()) as { success?: boolean }
    return data.success === true
  } catch (error) {
    console.error('[contact] Turnstile verification failed:', error)
    return false
  }
}
