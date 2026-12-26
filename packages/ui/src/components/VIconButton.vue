<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import VIcon from '../icons/VIcon.vue'
import type { ButtonSize, ButtonVariant } from './VButton.vue'

export interface VIconButtonProps {
  icon: string
  label: string
  variant?: ButtonVariant
  size?: ButtonSize
  rounded?: boolean
  loading?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const props = withDefaults(defineProps<VIconButtonProps>(), {
  variant: 'ghost',
  size: 'md',
  rounded: false,
  loading: false,
  disabled: false,
  type: 'button',
})

const waving = ref(false)
let waveTimer: ReturnType<typeof setTimeout> | null = null
let waveRaf: number | null = null

function triggerWave() {
  if (props.disabled || props.loading) return
  waving.value = false
  if (waveTimer) clearTimeout(waveTimer)
  if (waveRaf !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(waveRaf)
    waveRaf = null
  }
  const start = () => {
    waving.value = true
    waveTimer = setTimeout(() => {
      waving.value = false
    }, 380)
  }
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    waveRaf = window.requestAnimationFrame(() => {
      waveRaf = null
      start()
    })
  } else {
    start()
  }
}

onUnmounted(() => {
  if (waveTimer) clearTimeout(waveTimer)
  if (waveRaf !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(waveRaf)
  }
})
</script>

<template>
  <button
    :type="type"
    class="vk-btn vk-icon-btn"
    :class="[
      `vk-btn--${variant}`,
      `vk-icon-btn--${size}`,
      { 'vk-icon-btn--rounded': rounded, 'vk-btn--waving': waving },
    ]"
    :aria-label="label"
    :title="label"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : undefined"
    @click="triggerWave"
  >
    <v-icon :name="loading ? 'loading-orbit' : icon" :size="size === 'sm' ? 14 : 16" />
  </button>
</template>
