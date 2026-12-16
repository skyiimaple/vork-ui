<script setup lang="ts">
import VIcon from '../icons/VIcon.vue'
import VBadge, { type BadgeTone } from './VBadge.vue'

export interface VStatCardProps {
  label: string
  value: string | number
  delta?: string
  deltaTone?: BadgeTone
  icon?: string
  hint?: string
}

withDefaults(defineProps<VStatCardProps>(), {
  deltaTone: 'default',
})
</script>

<template>
  <div class="vk-stat">
    <div class="vk-stat__head">
      <span>{{ label }}</span>
      <v-icon v-if="icon" :name="icon" :size="16" />
    </div>
    <div class="vk-stat__value">{{ value }}</div>
    <div v-if="delta || hint || $slots.footer" class="vk-stat__foot">
      <v-badge v-if="delta" :tone="deltaTone">{{ delta }}</v-badge>
      <span v-if="hint">{{ hint }}</span>
      <slot name="footer" />
    </div>
  </div>
</template>
