<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import VIcon from '../icons/VIcon.vue'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface VButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  type?: 'button' | 'submit' | 'reset'
  loading?: boolean
  disabled?: boolean
  block?: boolean
  icon?: string
  iconRight?: string
}

const props = withDefaults(defineProps<VButtonProps>(), {
  variant: 'secondary',
  size: 'md',
  type: 'button',
  loading: false,
  disabled: false,
  block: false,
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
    class="vk-btn"
    :class="[
      `vk-btn--${variant}`,
      `vk-btn--${size}`,
      { 'vk-btn--block': block, 'vk-btn--waving': waving },
    ]"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : undefined"
    @click="triggerWave"
  >
    <v-icon v-if="loading" name="loading-orbit" :size="size === 'sm' ? 14 : 16" />
    <v-icon v-else-if="icon" :name="icon" :size="size === 'sm' ? 14 : 16" />
    <slot />
    <v-icon v-if="iconRight && !loading" :name="iconRight" :size="size === 'sm' ? 14 : 16" />
  </button>
</template>
