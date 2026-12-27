import { readonly, ref } from 'vue'

export type MessageTone = 'info' | 'success' | 'warning' | 'error' | 'loading'
export type MessagePlacement = 'top' | 'center' | 'bottom'
export type MessageOffset = number | string

export interface MessageItem {
  id: string
  tone: MessageTone
  content: string
  duration: number
  placement?: MessagePlacement
  offset?: MessageOffset
  closable: boolean
}

export interface MessageOptions {
  tone?: MessageTone
  duration?: number
  placement?: MessagePlacement
  offset?: MessageOffset
  closable?: boolean
}

const items = ref<MessageItem[]>([])
let seq = 0
const timers = new Map<string, ReturnType<typeof setTimeout>>()

function dismiss(id: string) {
  const timer = timers.get(id)
  if (timer) {
    clearTimeout(timer)
    timers.delete(id)
  }
  items.value = items.value.filter((item) => item.id !== id)
}

function clear() {
  for (const timer of timers.values()) {
    clearTimeout(timer)
  }
  timers.clear()
  items.value = []
}

function show(content: string, options: MessageOptions = {}): string {
  const id = `vk-message-${++seq}`
  const tone: MessageTone = options.tone ?? 'info'
  const duration = options.duration ?? (tone === 'loading' ? 0 : 3000)
  const entry: MessageItem = {
    id,
    tone,
    content,
    duration,
    placement: options.placement,
    offset: options.offset,
    closable: options.closable ?? false,
  }
  items.value = [...items.value, entry]
  if (duration > 0) {
    const timer = setTimeout(() => dismiss(id), duration)
    timers.set(id, timer)
  }
  return id
}

export function useMessage() {
  return {
    items: readonly(items),
    show,
    info: (content: string, options: Omit<MessageOptions, 'tone'> = {}) =>
      show(content, { ...options, tone: 'info' }),
    success: (content: string, options: Omit<MessageOptions, 'tone'> = {}) =>
      show(content, { ...options, tone: 'success' }),
    warning: (content: string, options: Omit<MessageOptions, 'tone'> = {}) =>
      show(content, { ...options, tone: 'warning' }),
    error: (content: string, options: Omit<MessageOptions, 'tone'> = {}) =>
      show(content, { ...options, tone: 'error' }),
    loading: (content: string, options: Omit<MessageOptions, 'tone'> = {}) =>
      show(content, { ...options, tone: 'loading' }),
    dismiss,
    clear,
  }
}
