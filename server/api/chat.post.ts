// ============================================================
// POST /api/chat — Secured, portfolio-scoped Gemini AI assistant
// Security layers:
//   - Server-only API key (never exposed to browser)
//   - Optional Origin check against NUXT_PUBLIC_SITE_URL
//   - In-memory sliding-window rate limit (12 req / 60s per IP)
//   - Strict payload validation & sanitization
//   - Grounded systemInstruction + anti-injection scope guardrails
//   - Model auto-fallback + bounded maxOutputTokens
// ============================================================

interface ChatMessage {
  role: 'user' | 'model'
  content: string
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>
    }
    finishReason?: string
  }>
}

const MAX_MESSAGES = 12
const MAX_MESSAGE_LENGTH = 500

const sanitizeText = (input: string) =>
  input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()

function isAllowedOrigin(event: Parameters<typeof defineEventHandler>[0] extends (e: infer E) => unknown ? E : never, siteUrl: string): boolean {
  if (!siteUrl || process.env.NODE_ENV !== 'production') return true
  const origin = getHeader(event, 'origin')
  if (!origin) return true
  try {
    return new URL(origin).origin === new URL(siteUrl).origin
  } catch {
    return false
  }
}

async function callGemini(
  apiKey: string,
  model: string,
  systemInstruction: string,
  messages: ChatMessage[]
): Promise<{ ok: boolean, status: number, text?: string }> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemInstruction }]
      },
      contents: messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      })),
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens: 350
      }
    }),
    signal: AbortSignal.timeout(15_000)
  })

  if (!res.ok) {
    return { ok: false, status: res.status }
  }

  const data = (await res.json()) as GeminiResponse
  const text = data.candidates?.[0]?.content?.parts
    ?.map(part => part.text || '')
    .join('')
    .trim()

  if (!text) {
    return { ok: false, status: 502 }
  }

  return { ok: true, status: 200, text }
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)

  // 1. Origin check in production when siteUrl is configured
  const siteUrl = (config.public.siteUrl || process.env.NUXT_PUBLIC_SITE_URL || '').trim()
  if (!isAllowedOrigin(event, siteUrl)) {
    throw createError({ statusCode: 403, statusMessage: 'Origin not allowed' })
  }

  // 2. Rate limiting
  const rate = checkChatRateLimit(event)
  if (!rate.allowed) {
    setHeader(event, 'Retry-After', String(rate.retryAfterSec))
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many requests',
      data: { code: 'RATE_LIMITED', retryAfter: rate.retryAfterSec }
    })
  }

  // 3. Validate API key configuration (fallback to process.env for serverless runtime updates)
  const apiKey = (config.geminiApiKey || process.env.GEMINI_API_KEY || '').trim()
  if (!apiKey) {
    throw createError({
      statusCode: 503,
      statusMessage: 'AI assistant is not configured',
      data: { code: 'AI_NOT_CONFIGURED' }
    })
  }

  // 4. Parse & validate request body
  let body: Record<string, unknown> | undefined
  try {
    body = await readBody<Record<string, unknown>>(event)
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid JSON body' })
  }
  const locale: 'en' | 'id' = body?.locale === 'id' ? 'id' : 'en'
  const rawMessages = body?.messages

  if (!Array.isArray(rawMessages) || rawMessages.length === 0 || rawMessages.length > MAX_MESSAGES) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid messages payload' })
  }

  const messages: ChatMessage[] = []
  for (const item of rawMessages) {
    if (!item || typeof item !== 'object') {
      throw createError({ statusCode: 400, statusMessage: 'Invalid message item' })
    }
    const role = (item as Record<string, unknown>).role
    const rawContent = (item as Record<string, unknown>).content
    if ((role !== 'user' && role !== 'model') || typeof rawContent !== 'string') {
      throw createError({ statusCode: 400, statusMessage: 'Invalid message format' })
    }
    const content = sanitizeText(rawContent)
    if (!content || content.length > MAX_MESSAGE_LENGTH) {
      throw createError({ statusCode: 400, statusMessage: 'Message length out of bounds' })
    }
    messages.push({ role, content })
  }

  if (messages[messages.length - 1]?.role !== 'user') {
    throw createError({ statusCode: 400, statusMessage: 'Last message must be from user' })
  }

  // Ensure Gemini history begins with a user turn
  const firstUserIdx = messages.findIndex(m => m.role === 'user')
  const normalizedMessages = firstUserIdx >= 0 ? messages.slice(firstUserIdx) : messages

  // 5. Build grounded portfolio system instruction (build-time snapshot, zero SQLite runtime)
  const context = getPortfolioContext(locale)
  const systemInstruction = buildPortfolioSystemPrompt(context, locale)

  // 6. Call Gemini with automatic model fallback
  const primaryModel = (config.geminiChatModel || process.env.GEMINI_CHAT_MODEL || 'gemini-2.5-flash').trim()
  const fallbackModels = [primaryModel, 'gemini-flash-latest']
    .filter((m, idx, arr) => Boolean(m) && arr.indexOf(m) === idx)

  for (const model of fallbackModels) {
    try {
      const result = await callGemini(apiKey, model, systemInstruction, normalizedMessages)
      if (result.ok && result.text) {
        return { reply: result.text }
      }
      console.error('[api/chat] Gemini call returned non-OK', { model, status: result.status })
      // Retry only on transient capacity/rate/model-not-found errors
      if (![404, 429, 500, 502, 503, 504].includes(result.status)) {
        break
      }
    } catch (err) {
      console.error('[api/chat] Gemini call threw', { model, message: err instanceof Error ? err.message : 'unknown' })
    }
  }

  throw createError({
    statusCode: 502,
    statusMessage: 'AI assistant is temporarily unavailable',
    data: { code: 'AI_UNAVAILABLE' }
  })
})
