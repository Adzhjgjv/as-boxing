/** In-memory sliding window. One server instance only. See ADS-READINESS.md. */

export const RATE_LIMIT_MAX = 10
export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000

type Bucket = number[]

const globalStore = globalThis as typeof globalThis & { __asbContactRate?: Map<string, Bucket> }

function buckets(): Map<string, Bucket> {
  if (!globalStore.__asbContactRate) globalStore.__asbContactRate = new Map()
  return globalStore.__asbContactRate
}

export function resetRateLimitForTests() {
  globalStore.__asbContactRate = new Map()
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first.slice(0, 80)
  }
  const real = request.headers.get('x-real-ip')?.trim()
  if (real) return real.slice(0, 80)
  return 'unknown'
}

export function rateLimit(ip: string, now = Date.now()): { ok: true } | { ok: false; retryAfter: number } {
  const store = buckets()
  if (store.size > 5000) {
    const oldest = store.keys().next().value
    if (oldest) store.delete(oldest)
  }

  const fresh = (store.get(ip) ?? []).filter((stamp) => now - stamp < RATE_LIMIT_WINDOW_MS)
  if (fresh.length >= RATE_LIMIT_MAX) {
    const retryAfter = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - fresh[0])) / 1000))
    store.set(ip, fresh)
    return { ok: false, retryAfter }
  }

  fresh.push(now)
  store.set(ip, fresh)
  return { ok: true }
}
