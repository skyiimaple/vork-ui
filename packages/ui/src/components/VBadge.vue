<script setup lang="ts">
import VIcon from '../icons/VIcon.vue'

export type BadgeTone = 'default' | 'accent' | 'info' | 'success' | 'warning' | 'danger' | 'violet'

export interface VBadgeProps {
  tone?: BadgeTone
  dot?: boolean
  pulse?: boolean
}

withDefaults(defineProps<VBadgeProps>(), {
  tone: 'default',
  dot: false,
  pulse: false,
})
</script>

<template>
  <span class="vk-badge" :class="`vk-badge--${tone}`">
    <v-icon v-if="pulse" name="status-pulse" :size="12" />
    <span v-else-if="dot" class="vk-badge__dot" />
    <slot />
  </span>
</template>
