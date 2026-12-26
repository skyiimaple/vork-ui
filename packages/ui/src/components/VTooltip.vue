<script setup lang="ts">
import { nextTick, ref } from 'vue'

export interface VTooltipProps {
  content: string
  detail?: string
  shortcut?: string
  placement?: 'top' | 'bottom' | 'left' | 'right'
  disabled?: boolean
}

const props = withDefaults(defineProps<VTooltipProps>(), {
  placement: 'right',
  disabled: false,
})

const triggerRef = ref<HTMLElement | null>(null)
const visible = ref(false)
const tipStyle = ref<Record<string, string>>({})

function updateTipPosition() {
  const el = triggerRef.value
  if (!el || typeof window === 'undefined') return
  const rect = el.getBoundingClientRect()
  if (props.placement === 'top') {
    tipStyle.value = {
      left: `${rect.left + rect.width / 2}px`,
      bottom: `${window.innerHeight - rect.top + 8}px`,
      transform: 'translateX(-50%)',
    }
  } else if (props.placement === 'bottom') {
    tipStyle.value = {
      left: `${rect.left + rect.width / 2}px`,
      top: `${rect.bottom + 8}px`,
      transform: 'translateX(-50%)',
    }
  } else if (props.placement === 'left') {
    tipStyle.value = {
      right: `${window.innerWidth - rect.left + 8}px`,
      top: `${rect.top + rect.height / 2}px`,
      transform: 'translateY(-50%)',
    }
  } else {
    tipStyle.value = {
      left: `${rect.right + 8}px`,
      top: `${rect.top + rect.height / 2}px`,
      transform: 'translateY(-50%)',
    }
  }
}

async function show() {
  if (props.disabled || !props.content) return
  updateTipPosition()
  visible.value = true
  await nextTick()
  updateTipPosition()
}

function hide() {
  visible.value = false
}
</script>

<template>
  <span
    ref="triggerRef"
    class="vk-tooltip-trigger"
    style="display: inline-flex"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
  >
    <slot />
  </span>
  <teleport to="body">
    <transition name="vk-tooltip-fade">
      <div v-if="visible" role="tooltip" class="vk-tooltip" :style="tipStyle">
        <span>{{ content }}</span>
        <span v-if="detail" style="opacity: 0.78; font-weight: 400">{{ detail }}</span>
        <kbd v-if="shortcut" class="vk-tooltip__kbd">{{ shortcut }}</kbd>
      </div>
    </transition>
  </teleport>
</template>
