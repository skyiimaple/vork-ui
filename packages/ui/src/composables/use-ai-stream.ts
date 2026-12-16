import { computed, getCurrentInstance, onUnmounted, readonly, ref } from 'vue'

export type AiStreamStatus = 'idle' | 'streaming' | 'done' | 'aborted' | 'error'

export interface AiStreamUsage {
  promptTokens?: number
  completionTokens?: number
  totalTokens?: number
}

export interface AiStreamChunk {
  delta?: string
  thinkingDelta?: string
  usage?: AiStreamUsage
}

export interface AiStreamStartContext {
  signal: AbortSignal
  push: (chunk: string | AiStreamChunk) => void
}

export type AiStreamProducer = (
  ctx: AiStreamStartContext,
) => Promise<void> | AsyncIterable<string | AiStreamChunk>

export interface UseAiStreamOptions {
  onDelta?: (delta: string, accumulated: string) => void
  onThinkingDelta?: (delta: string, accumulated: string) => void
  onDone?: (result: {
    content: string
    thinking: string
    durationMs: number
    usage: AiStreamUsage | null
  }) => void
  onError?: (error: Error) => void
  onAbort?: () => void
}

/**
 * Split a raw SSE text buffer into complete `data:` event payloads and the unparsed remainder.
 */
export function parseSseLines(buffer: string): { events: string[]; rest: string } {
  const normalized = buffer.replace(/\r\n/g, '\n')
  const blocks = normalized.split('\n\n')
  const rest = blocks.pop() ?? ''
  const events: string[] = []

  for (const block of blocks) {
    const dataLines: string[] = []
    for (const line of block.split('\n')) {
      if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).trimStart())
      }
    }
    if (dataLines.length > 0) {
      const payload = dataLines.join('\n')
      if (payload) events.push(payload)
    }
  }

  return { events, rest }
}

function isAbortError(err: unknown): boolean {
  return (
    (err instanceof DOMException && err.name === 'AbortError') ||
    (err instanceof Error && err.name === 'AbortError')
  )
}

function isAsyncIterable(value: unknown): value is AsyncIterable<string | AiStreamChunk> {
  return (
    typeof value === 'object' &&
    value !== null &&
    Symbol.asyncIterator in value &&
    typeof (value as { [Symbol.asyncIterator]?: unknown })[Symbol.asyncIterator] === 'function'
  )
}

export function useAiStream(options: UseAiStreamOptions = {}) {
  const status = ref<AiStreamStatus>('idle')
  const content = ref('')
  const thinking = ref('')
  const error = ref<string | null>(null)
  const durationMs = ref(0)
  const usage = ref<AiStreamUsage | null>(null)

  const isStreaming = computed(() => status.value === 'streaming')

  let controller: AbortController | null = null
  let runSeq = 0

  function applyChunk(chunk: string | AiStreamChunk, runId: number) {
    if (runId !== runSeq) return
    if (typeof chunk === 'string') {
      if (!chunk) return
      content.value += chunk
      options.onDelta?.(chunk, content.value)
      return
    }
    if (chunk.thinkingDelta) {
      thinking.value += chunk.thinkingDelta
      options.onThinkingDelta?.(chunk.thinkingDelta, thinking.value)
    }
    if (chunk.delta) {
      content.value += chunk.delta
      options.onDelta?.(chunk.delta, content.value)
    }
    if (chunk.usage) {
      usage.value = chunk.usage
    }
  }

  function markAborted(currentRunId: number) {
    if (currentRunId !== runSeq) return
    if ((status.value as AiStreamStatus) !== 'aborted') {
      status.value = 'aborted'
      options.onAbort?.()
    }
  }

  function abort() {
    if (!controller) return
    const ctrl = controller
    controller = null
    ctrl.abort()
    if ((status.value as AiStreamStatus) === 'streaming') {
      status.value = 'aborted'
      options.onAbort?.()
    }
  }

  function reset() {
    abort()
    runSeq += 1
    status.value = 'idle'
    content.value = ''
    thinking.value = ''
    error.value = null
    durationMs.value = 0
    usage.value = null
  }

  async function start(producer: AiStreamProducer): Promise<void> {
    if (controller) {
      controller.abort()
      controller = null
    }

    const runId = ++runSeq
    const startedAt = Date.now()
    const nextController = typeof AbortController !== 'undefined' ? new AbortController() : null
    controller = nextController

    status.value = 'streaming'
    content.value = ''
    thinking.value = ''
    error.value = null
    durationMs.value = 0
    usage.value = null

    const signal = nextController ? nextController.signal : ({ aborted: false } as AbortSignal)

    try {
      const result = producer({
        signal,
        push: (chunk) => {
          if (!signal.aborted) applyChunk(chunk, runId)
        },
      })

      if (isAsyncIterable(result)) {
        for await (const chunk of result) {
          if (signal.aborted || runId !== runSeq) break
          applyChunk(chunk, runId)
        }
      } else {
        await result
      }

      if (runId !== runSeq) return
      durationMs.value = Math.max(0, Date.now() - startedAt)

      if (signal.aborted || (status.value as AiStreamStatus) === 'aborted') {
        markAborted(runId)
        return
      }

      status.value = 'done'
      options.onDone?.({
        content: content.value,
        thinking: thinking.value,
        durationMs: durationMs.value,
        usage: usage.value,
      })
    } catch (err) {
      if (runId !== runSeq) return
      durationMs.value = Math.max(0, Date.now() - startedAt)
      if (signal.aborted || isAbortError(err)) {
        markAborted(runId)
        return
      }
      const errObj = err instanceof Error ? err : new Error(String(err))
      status.value = 'error'
      error.value = errObj.message
      options.onError?.(errObj)
    } finally {
      if (controller === nextController) {
        controller = null
      }
    }
  }

  if (getCurrentInstance()) {
    onUnmounted(() => {
      abort()
    })
  }

  return {
    status: readonly(status),
    isStreaming,
    content: readonly(content),
    thinking: readonly(thinking),
    error: readonly(error),
    durationMs: readonly(durationMs),
    usage: readonly(usage),
    start,
    abort,
    reset,
  }
}
