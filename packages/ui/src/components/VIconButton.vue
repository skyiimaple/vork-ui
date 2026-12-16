<script setup lang="ts">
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

withDefaults(defineProps<VIconButtonProps>(), {
  variant: 'ghost',
  size: 'md',
  rounded: false,
  loading: false,
  disabled: false,
  type: 'button',
})
</script>

<template>
  <button
    :type="type"
    class="vk-btn vk-icon-btn"
    :class="[`vk-btn--${variant}`, `vk-icon-btn--${size}`, { 'vk-icon-btn--rounded': rounded }]"
    :aria-label="label"
    :title="label"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : undefined"
  >
    <v-icon :name="loading ? 'loading-orbit' : icon" :size="size === 'sm' ? 14 : 16" />
  </button>
</template>
