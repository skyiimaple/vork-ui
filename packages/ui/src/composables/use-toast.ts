import { readonly, ref } from 'vue'

export type ToastTone = 'info' | 'success' | 'warning' | 'error'

export interface ToastItem {
  id: string
  tone: ToastTone
  title?: string
  message: string
  duration: number
}

export interface ToastOptions {
  tone?: ToastTone
  title?: string
  duration?: number
}

const items = ref<ToastItem[]>([])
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

function push(message: string, options: ToastOptions = {}): string {
  const id = `vk-toast-${++seq}`
  const duration = options.duration ?? 3500
  const entry: ToastItem = {
    id,
    tone: options.tone ?? 'info',
    title: options.title,
    message,
    duration,
  }
  items.value = [...items.value, entry]
  if (duration > 0) {
    const timer = setTimeout(() => dismiss(id), duration)
    timers.set(id, timer)
  }
  return id
}

export function useToast() {
  return {
    items: readonly(items),
    push,
    info: (message: string, options: Omit<ToastOptions, 'tone'> = {}) =>
      push(message, { ...options, tone: 'info' }),
    success: (message: string, options: Omit<ToastOptions, 'tone'> = {}) =>
      push(message, { ...options, tone: 'success' }),
    warning: (message: string, options: Omit<ToastOptions, 'tone'> = {}) =>
      push(message, { ...options, tone: 'warning' }),
    error: (message: string, options: Omit<ToastOptions, 'tone'> = {}) =>
      push(message, { ...options, tone: 'error' }),
    dismiss,
    clear,
  }
}
