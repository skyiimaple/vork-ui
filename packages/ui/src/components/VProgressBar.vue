<script setup lang="ts">
import { computed } from 'vue'

export interface VProgressBarProps {
  value: number
  max?: number
  warningAt?: number
  dangerAt?: number
  showLabel?: boolean
  size?: 'sm' | 'md'
  label?: string
}

const props = withDefaults(defineProps<VProgressBarProps>(), {
  max: 100,
  warningAt: 80,
  dangerAt: 100,
  showLabel: false,
  size: 'sm',
})

const percent = computed(() => {
  if (props.max <= 0) return 0
  return Math.max(0, Math.min(100, Math.round((props.value / props.max) * 100)))
})

const toneClass = computed(() => {
  if (percent.value >= props.dangerAt) return 'vk-progress__fill--danger'
  if (percent.value >= props.warningAt) return 'vk-progress__fill--warning'
  return ''
})
</script>

<template>
  <div class="vk-progress">
    <div v-if="showLabel || label" class="vk-progress__meta">
      <span>{{ label }}</span>
      <span>{{ percent }}%</span>
    </div>
    <div
      class="vk-progress__track"
      :class="`vk-progress__track--${size}`"
      role="progressbar"
      :aria-valuenow="value"
      :aria-valuemin="0"
      :aria-valuemax="max"
    >
      <div class="vk-progress__fill" :class="toneClass" :style="{ width: `${percent}%` }" />
    </div>
  </div>
</template>
