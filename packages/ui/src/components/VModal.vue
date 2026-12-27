<script setup lang="ts">
import {
  Comment,
  Fragment,
  Text,
  computed,
  onUnmounted,
  useId,
  useSlots,
  watch,
  type VNode,
} from 'vue'
import VIconButton from './VIconButton.vue'

export interface VModalProps {
  open: boolean
  title?: string
  description?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  role?: 'dialog' | 'alertdialog'
  closable?: boolean
  closeOnMask?: boolean
  closeOnEsc?: boolean
}

const props = withDefaults(defineProps<VModalProps>(), {
  size: 'md',
  role: 'dialog',
  closable: true,
  closeOnMask: true,
  closeOnEsc: true,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
  close: []
}>()

const slots = useSlots()
const titleId = `vk-modal-title-${useId()}`

function hasRenderableNodes(nodes: VNode[] | undefined): boolean {
  if (!nodes || nodes.length === 0) return false
  return nodes.some((node) => {
    if (node.type === Comment) return false
    if (node.type === Text) {
      return typeof node.children === 'string' && node.children.trim().length > 0
    }
    if (node.type === Fragment) {
      return Array.isArray(node.children) && hasRenderableNodes(node.children as VNode[])
    }
    return true
  })
}

const hasBody = computed(() => hasRenderableNodes(slots.default?.()))

function close() {
  emit('update:open', false)
  emit('close')
}

function handleMaskClick(event: MouseEvent) {
  if (props.closeOnMask && event.target === event.currentTarget) {
    close()
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (props.open && props.closeOnEsc && event.key === 'Escape') {
    event.preventDefault()
    close()
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (typeof window === 'undefined') return
    if (isOpen) window.addEventListener('keydown', handleKeydown)
    else window.removeEventListener('keydown', handleKeydown)
  },
  { immediate: true },
)

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <teleport to="body">
    <transition name="vk-modal-fade">
      <div v-if="open" class="vk-overlay-mask" @click="handleMaskClick">
        <div
          class="vk-modal"
          :class="[`vk-modal--${size}`, { 'vk-modal--no-body': !hasBody }]"
          :role="role"
          aria-modal="true"
          :aria-labelledby="title ? titleId : undefined"
        >
          <header v-if="title || description || closable || $slots.header" class="vk-modal__header">
            <slot name="header">
              <div>
                <h3 v-if="title" :id="titleId" class="vk-modal__title">{{ title }}</h3>
                <p v-if="description" class="vk-modal__desc">{{ description }}</p>
              </div>
            </slot>
            <v-icon-button v-if="closable" icon="x" label="关闭弹窗" size="sm" @click="close" />
          </header>
          <div v-if="hasBody" class="vk-modal__body">
            <slot />
          </div>
          <footer v-if="$slots.footer" class="vk-modal__footer">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </transition>
  </teleport>
</template>
