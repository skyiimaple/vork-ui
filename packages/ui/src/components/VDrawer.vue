<script setup lang="ts">
import { onUnmounted, useId, watch } from 'vue'
import VIconButton from './VIconButton.vue'

export interface VDrawerProps {
  open: boolean
  side?: 'right' | 'left'
  size?: 'sm' | 'md' | 'lg'
  title?: string
  description?: string
  closable?: boolean
  closeOnMask?: boolean
  closeOnEsc?: boolean
}

const props = withDefaults(defineProps<VDrawerProps>(), {
  side: 'right',
  size: 'md',
  closable: true,
  closeOnMask: true,
  closeOnEsc: true,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
  close: []
}>()

const titleId = `vk-drawer-title-${useId()}`

function close() {
  emit('update:open', false)
  emit('close')
}

function handleMaskClick(event: MouseEvent) {
  if (props.closeOnMask && event.target === event.currentTarget) close()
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
  if (typeof window !== 'undefined') window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <teleport to="body">
    <transition name="vk-drawer-slide">
      <div
        v-if="open"
        class="vk-drawer-mask"
        :class="`vk-drawer-mask--${side}`"
        @click="handleMaskClick"
      >
        <aside
          class="vk-drawer"
          :class="[`vk-drawer--${size}`, { 'vk-drawer--left': side === 'left' }]"
          role="dialog"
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
            <v-icon-button v-if="closable" icon="x" label="关闭抽屉" size="sm" @click="close" />
          </header>
          <div class="vk-modal__body">
            <slot />
          </div>
          <footer v-if="$slots.footer" class="vk-modal__footer">
            <slot name="footer" />
          </footer>
        </aside>
      </div>
    </transition>
  </teleport>
</template>
