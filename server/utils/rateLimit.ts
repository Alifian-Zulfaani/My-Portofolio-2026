// ============================================================
// IN-MEMORY SLIDING-WINDOW RATE LIMITER
// Protects /api/chat from spam & quota drain
// ============================================================

import type { H3Event } from 'h3'

interface Bucket {
  timestamps: number[]
}

const buckets = new Map<string, Bucket>()
const WINDOW_MS = 60_000
const MAX_REQUESTS = 12
const MAX_BUCKETS = 500

function getClientKey(event: H3Event): string {
  const forwarded = getHeader(event, 'x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  return event.node?.req?.socket?.remoteAddress || 'unknown'
}

export function checkChatRateLimit(event: H3Event): { allowed: boolean, retryAfterSec: number } {
  const now = Date.now()
  const key = getClientKey(event)

  // Periodic cleanup to keep memory bounded
  if (buckets.size > MAX_BUCKETS) {
    for (const [k, bucket] of buckets) {
      const fresh = bucket.timestamps.filter(ts => now - ts < WINDOW_MS)
      if (fresh.length === 0) buckets.delete(k)
      else bucket.timestamps = fresh
    }
  }

  const bucket = buckets.get(key) ?? { timestamps: [] }
  const recent = bucket.timestamps.filter(ts => now - ts < WINDOW_MS)

  if (recent.length >= MAX_REQUESTS) {
    const oldest = recent[0] ?? now
    const retryAfterSec = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000))
    buckets.set(key, { timestamps: recent })
    return { allowed: false, retryAfterSec }
  }

  recent.push(now)
  buckets.set(key, { timestamps: recent })
  return { allowed: true, retryAfterSec: 0 }
}
