import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

export const FORM_TOKEN_TTL_MS = 15 * 60 * 1000

type Payload = { exp: number; n: string }

function sign(secret: string, body: string): string {
  return createHmac('sha256', secret).update(body).digest('base64url')
}

export function signFormToken(secret: string, now = Date.now()): string {
  const payload: Payload = { exp: now + FORM_TOKEN_TTL_MS, n: randomBytes(16).toString('hex') }
  const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
  return `${body}.${sign(secret, body)}`
}

export function verifyFormToken(token: string, secret: string, now = Date.now()): { nonce: string } | null {
  if (!secret) return null
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [body, mac] = parts
  if (!body || !mac) return null

  const expected = sign(secret, body)
  const left = Buffer.from(mac)
  const right = Buffer.from(expected)
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null

  let payload: Payload
  try {
    payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as Payload
  } catch {
    return null
  }

  if (!payload || typeof payload.exp !== 'number' || typeof payload.n !== 'string') return null
  if (!Number.isFinite(payload.exp) || payload.exp < now) return null
  if (!/^[a-f0-9]{32}$/.test(payload.n)) return null
  return { nonce: payload.n }
}
