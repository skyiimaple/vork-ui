import { readonly, ref } from 'vue'

export interface ConfirmOptions {
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  danger?: boolean
}

export interface PendingConfirm extends ConfirmOptions {
  id: number
}

const currentConfirm = ref<PendingConfirm | null>(null)
let nextId = 0
let activeResolver: ((accepted: boolean) => void) | null = null

function resolveCurrent(accepted: boolean) {
  const resolver = activeResolver
  activeResolver = null
  currentConfirm.value = null
  resolver?.(accepted)
}

function confirm(options: ConfirmOptions): Promise<boolean> {
  if (activeResolver) {
    activeResolver(false)
    activeResolver = null
  }
  return new Promise<boolean>((resolve) => {
    activeResolver = resolve
    currentConfirm.value = {
      id: ++nextId,
      confirmText: '确认',
      cancelText: '取消',
      danger: false,
      ...options,
    }
  })
}

export function useConfirm() {
  return {
    currentConfirm: readonly(currentConfirm),
    confirm,
    accept: () => resolveCurrent(true),
    cancel: () => resolveCurrent(false),
  }
}
