<script setup lang="ts">
// ============================================================
// PORTFOLIO CHAT WIDGET — Floating bottom-right AI assistant
// - Zero heavy DOM on initial load (panel only mounts when opened)
// - Bilingual EN/ID synced with useLocale()
// - Plain-text rendering only (no v-html -> zero XSS risk)
// - Calls secured server-only /api/chat scoped to portfolio topics
// ============================================================

interface ChatMessage {
  role: 'user' | 'model'
  content: string
}

interface TextToken {
  type: 'text' | 'bold' | 'italic' | 'code'
  value: string
}

interface MessageBlock {
  type: 'paragraph' | 'bullet' | 'spacer'
  tokens: TextToken[]
}

const INLINE_TOKEN_RE = /(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\*[^*\s][^*]*?\*)/g

const parseInlineTokens = (raw: string): TextToken[] => {
  const tokens: TextToken[] = []
  let lastIndex = 0
  for (const match of raw.matchAll(INLINE_TOKEN_RE)) {
    const start = match.index ?? 0
    if (start > lastIndex) {
      tokens.push({ type: 'text', value: raw.slice(lastIndex, start).replace(/\*\*/g, '') })
    }
    const segment = match[0]
    if ((segment.startsWith('**') && segment.endsWith('**')) || (segment.startsWith('__') && segment.endsWith('__'))) {
      tokens.push({ type: 'bold', value: segment.slice(2, -2) })
    } else if (segment.startsWith('`') && segment.endsWith('`')) {
      tokens.push({ type: 'code', value: segment.slice(1, -1) })
    } else if (segment.startsWith('*') && segment.endsWith('*')) {
      tokens.push({ type: 'italic', value: segment.slice(1, -1) })
    }
    lastIndex = start + segment.length
  }
  if (lastIndex < raw.length) {
    tokens.push({ type: 'text', value: raw.slice(lastIndex).replace(/\*\*/g, '') })
  }
  return tokens
}

const parseMessageBlocks = (content: string): MessageBlock[] => {
  const lines = content.split(/\r?\n/)
  const blocks: MessageBlock[] = []

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) {
      if (blocks.length > 0 && blocks[blocks.length - 1]?.type !== 'spacer') {
        blocks.push({ type: 'spacer', tokens: [] })
      }
      continue
    }

    const bulletMatch = line.match(/^[-*•]\s+(.*)$/)
    if (bulletMatch?.[1]) {
      blocks.push({ type: 'bullet', tokens: parseInlineTokens(bulletMatch[1]) })
      continue
    }

    const headingMatch = line.match(/^#{1,6}\s+(.*)$/)
    if (headingMatch?.[1]) {
      blocks.push({ type: 'paragraph', tokens: [{ type: 'bold', value: headingMatch[1].replace(/\*\*/g, '') }] })
      continue
    }

    blocks.push({ type: 'paragraph', tokens: parseInlineTokens(line) })
  }

  return blocks
}

const MAX_LENGTH = 500
const MAX_HISTORY = 12

const { global } = useAppConfig()
const { locale, t } = useLocale()

const isOpen = useState('portfolio-chat-open', () => false)
const input = ref('')
const isLoading = ref(false)
const errorMessage = ref('')
const messages = ref<ChatMessage[]>([])

const scrollContainer = ref<HTMLElement | null>(null)
const textareaEl = ref<HTMLTextAreaElement | null>(null)

const remainingChars = computed(() => MAX_LENGTH - input.value.length)
const canSend = computed(() => input.value.trim().length > 0 && input.value.length <= MAX_LENGTH && !isLoading.value)

const scrollToBottom = async () => {
  await nextTick()
  if (scrollContainer.value) {
    scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight
  }
}

const openWidget = async () => {
  isOpen.value = true
  await nextTick()
  textareaEl.value?.focus()
  scrollToBottom()
}

const closeWidget = () => {
  isOpen.value = false
}

const toggleWidget = () => {
  if (isOpen.value) closeWidget()
  else openWidget()
}

const resetChat = () => {
  messages.value = []
  errorMessage.value = ''
  input.value = ''
  textareaEl.value?.focus()
}

const sendMessage = async (textOverride?: string) => {
  const raw = (textOverride ?? input.value).trim()
  if (!raw || raw.length > MAX_LENGTH || isLoading.value) return

  errorMessage.value = ''
  input.value = ''

  messages.value.push({ role: 'user', content: raw })
  isLoading.value = true
  await scrollToBottom()

  try {
    const payloadMessages = messages.value.slice(-MAX_HISTORY)
    const response = await $fetch<{ reply: string }>('/api/chat', {
      method: 'POST',
      body: {
        locale: locale.value,
        messages: payloadMessages
      }
    })

    if (response?.reply) {
      messages.value.push({ role: 'model', content: response.reply })
    } else {
      errorMessage.value = t.value.chat.errors.unavailable
    }
  } catch (err: unknown) {
    const fetchErr = err as { statusCode?: number, data?: { data?: { code?: string }, code?: string } }
    const code = fetchErr?.data?.data?.code || fetchErr?.data?.code
    const status = fetchErr?.statusCode

    if (code === 'AI_NOT_CONFIGURED' || status === 503) {
      errorMessage.value = t.value.chat.errors.notConfigured
    } else if (code === 'RATE_LIMITED' || status === 429) {
      errorMessage.value = t.value.chat.errors.rateLimited
    } else if (code === 'AI_UNAVAILABLE' || status === 502) {
      errorMessage.value = t.value.chat.errors.unavailable
    } else {
      errorMessage.value = t.value.chat.errors.generic
    }

    // Remove the unanswered user message so user can retry cleanly
    if (messages.value[messages.value.length - 1]?.role === 'user') {
      messages.value.pop()
      input.value = raw
    }
  } finally {
    isLoading.value = false
    await scrollToBottom()
  }
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    sendMessage()
  }
}

const onGlobalKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && isOpen.value) {
    closeWidget()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeydown)
})
</script>

<template>
  <div class="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
    <!-- Chat Panel (mounted only when opened) -->
    <Transition
      enter-active-class="transition duration-200 ease-out motion-reduce:transition-none"
      leave-active-class="transition duration-150 ease-in motion-reduce:transition-none"
      enter-from-class="opacity-0 translate-y-3 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-3 scale-95"
    >
      <section
        v-if="isOpen"
        role="dialog"
        :aria-label="t.chat.title"
        class="flex w-[calc(100vw-2rem)] sm:w-[380px] max-h-[min(75dvh,560px)] flex-col overflow-hidden rounded-2xl border border-default bg-default/95 backdrop-blur-xl shadow-2xl"
      >
        <!-- Header -->
        <div class="flex items-center justify-between gap-3 border-b border-default bg-elevated/70 px-4 py-3">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25">
              <UIcon
                name="i-lucide-sparkles"
                class="size-4.5"
              />
            </div>
            <div class="min-w-0">
              <p class="text-sm font-semibold text-highlighted truncate">
                {{ t.chat.title }}
              </p>
              <p class="text-[11px] text-muted truncate">
                {{ t.chat.subtitle }}
              </p>
            </div>
          </div>

          <div class="flex items-center gap-1 shrink-0">
            <UButton
              v-if="messages.length"
              icon="i-lucide-rotate-ccw"
              color="neutral"
              variant="ghost"
              size="xs"
              :aria-label="t.chat.resetLabel"
              @click="resetChat"
            />
            <UButton
              icon="i-lucide-x"
              color="neutral"
              variant="ghost"
              size="xs"
              :aria-label="t.chat.closeLabel"
              @click="closeWidget"
            />
          </div>
        </div>

        <!-- Messages -->
        <div
          ref="scrollContainer"
          class="flex-1 overflow-y-auto px-4 py-4 space-y-3"
        >
          <!-- Greeting bubble -->
          <div class="rounded-2xl rounded-tl-sm border border-default/70 bg-elevated/60 px-3.5 py-2.5 text-sm leading-relaxed text-highlighted">
            <p>{{ t.chat.greeting }}</p>
            <p class="mt-1.5 flex items-center gap-1 text-[11px] text-muted">
              <UIcon
                name="i-lucide-shield-check"
                class="size-3.5 text-primary shrink-0"
              />
              <span>{{ t.chat.scopeHint }}</span>
            </p>
          </div>

          <!-- Suggested quick prompts -->
          <div
            v-if="messages.length === 0 && !isLoading"
            class="flex flex-wrap gap-1.5 pt-1"
          >
            <button
              v-for="prompt in t.chat.prompts"
              :key="prompt"
              type="button"
              class="rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/20 cursor-pointer text-left"
              @click="sendMessage(prompt)"
            >
              {{ prompt }}
            </button>
          </div>

          <!-- Conversation messages (structured Vue tokens — zero v-html / zero XSS) -->
          <div
            v-for="(msg, idx) in messages"
            :key="idx"
            class="flex"
            :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
          >
            <div
              class="max-w-[85%] break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed"
              :class="msg.role === 'user'
                ? 'whitespace-pre-wrap rounded-tr-sm bg-primary text-white'
                : 'rounded-tl-sm border border-default/70 bg-elevated/60 text-highlighted space-y-1.5'"
            >
              <template v-if="msg.role === 'user'">
                {{ msg.content }}
              </template>
              <template v-else>
                <template
                  v-for="(block, bIdx) in parseMessageBlocks(msg.content)"
                  :key="bIdx"
                >
                  <div
                    v-if="block.type === 'spacer'"
                    class="h-1"
                    aria-hidden="true"
                  />
                  <div
                    v-else-if="block.type === 'bullet'"
                    class="flex items-start gap-2 pl-0.5"
                  >
                    <span
                      class="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span class="min-w-0">
                      <template
                        v-for="(tok, tIdx) in block.tokens"
                        :key="tIdx"
                      >
                        <strong
                          v-if="tok.type === 'bold'"
                          class="font-semibold text-highlighted"
                        >{{ tok.value }}</strong>
                        <em
                          v-else-if="tok.type === 'italic'"
                          class="italic"
                        >{{ tok.value }}</em>
                        <code
                          v-else-if="tok.type === 'code'"
                          class="rounded bg-default/80 px-1 py-0.5 font-mono text-[12px] text-primary"
                        >{{ tok.value }}</code>
                        <template v-else>{{ tok.value }}</template>
                      </template>
                    </span>
                  </div>
                  <p v-else>
                    <template
                      v-for="(tok, tIdx) in block.tokens"
                      :key="tIdx"
                    >
                      <strong
                        v-if="tok.type === 'bold'"
                        class="font-semibold text-highlighted"
                      >{{ tok.value }}</strong>
                      <em
                        v-else-if="tok.type === 'italic'"
                        class="italic"
                      >{{ tok.value }}</em>
                      <code
                        v-else-if="tok.type === 'code'"
                        class="rounded bg-default/80 px-1 py-0.5 font-mono text-[12px] text-primary"
                      >{{ tok.value }}</code>
                      <template v-else>{{ tok.value }}</template>
                    </template>
                  </p>
                </template>
              </template>
            </div>
          </div>

          <!-- Loading indicator -->
          <div
            v-if="isLoading"
            class="flex justify-start"
          >
            <div class="inline-flex items-center gap-2 rounded-2xl rounded-tl-sm border border-default/70 bg-elevated/60 px-3.5 py-2.5 text-xs text-muted">
              <UIcon
                name="i-lucide-loader-2"
                class="size-3.5 animate-spin motion-reduce:animate-none text-primary"
              />
              <span>{{ t.chat.thinking }}</span>
            </div>
          </div>

          <!-- Error / not configured banner -->
          <div
            v-if="errorMessage"
            class="rounded-xl border border-warning/30 bg-warning/10 p-3 text-xs text-highlighted space-y-2"
          >
            <p class="leading-relaxed">
              {{ errorMessage }}
            </p>
            <div class="flex items-center gap-2">
              <UButton
                :to="`mailto:${global.email}`"
                :label="t.chat.contactEmail"
                icon="i-lucide-mail"
                size="xs"
                color="neutral"
                variant="outline"
              />
              <UButton
                :to="global.meetingLink"
                target="_blank"
                rel="noopener noreferrer"
                :label="t.chat.contactWhatsapp"
                icon="i-simple-icons-whatsapp"
                size="xs"
                color="neutral"
                variant="outline"
              />
            </div>
          </div>
        </div>

        <!-- Input bar -->
        <form
          class="border-t border-default bg-elevated/40 p-3"
          @submit.prevent="sendMessage()"
        >
          <div class="flex items-end gap-2">
            <textarea
              ref="textareaEl"
              v-model="input"
              rows="1"
              :maxlength="MAX_LENGTH"
              :placeholder="t.chat.placeholder"
              :aria-label="t.chat.placeholder"
              class="flex-1 resize-none rounded-xl border border-default bg-default px-3 py-2 text-sm text-highlighted placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary max-h-24"
              @keydown="onKeydown"
            />
            <UButton
              type="submit"
              icon="i-lucide-send"
              size="md"
              :disabled="!canSend"
              :aria-label="t.chat.sendLabel"
              class="shrink-0 rounded-xl"
            />
          </div>
          <p
            v-if="remainingChars <= 100"
            class="mt-1 text-right text-[10px]"
            :class="remainingChars < 20 ? 'text-error' : 'text-muted'"
          >
            {{ remainingChars }} / {{ MAX_LENGTH }}
          </p>
        </form>
      </section>
    </Transition>

    <!-- Floating Toggle Button -->
    <button
      type="button"
      :aria-label="isOpen ? t.chat.closeLabel : t.chat.openLabel"
      :aria-expanded="isOpen"
      class="group flex size-13 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 ring-2 ring-primary/20 transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-primary/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/50 cursor-pointer"
      @click="toggleWidget"
    >
      <UIcon
        :name="isOpen ? 'i-lucide-x' : 'i-lucide-message-square-text'"
        class="size-5.5 transition-transform duration-200"
        :class="isOpen ? '' : 'group-hover:scale-110'"
      />
    </button>
  </div>
</template>
