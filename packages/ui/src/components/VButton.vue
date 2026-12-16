<script setup lang="ts">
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

withDefaults(defineProps<VButtonProps>(), {
  variant: 'secondary',
  size: 'md',
  type: 'button',
  loading: false,
  disabled: false,
  block: false,
})
</script>

<template>
  <button
    :type="type"
    class="vk-btn"
    :class="[`vk-btn--${variant}`, `vk-btn--${size}`, { 'vk-btn--block': block }]"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : undefined"
  >
    <v-icon v-if="loading" name="loading-orbit" :size="size === 'sm' ? 14 : 16" />
    <v-icon v-else-if="icon" :name="icon" :size="size === 'sm' ? 14 : 16" />
    <slot />
    <v-icon v-if="iconRight && !loading" :name="iconRight" :size="size === 'sm' ? 14 : 16" />
  </button>
</template>
