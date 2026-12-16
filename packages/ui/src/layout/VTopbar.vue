<script setup lang="ts">
import { computed } from 'vue'

export interface VTopbarProps {
  progress?: number
}

const props = defineProps<VTopbarProps>()

const clampedProgress = computed(() => {
  if (props.progress === undefined || Number.isNaN(props.progress)) return null
  return Math.max(0, Math.min(100, props.progress))
})
</script>

<template>
  <div class="vk-topbar">
    <div class="vk-topbar__left">
      <slot name="left" />
    </div>
    <div v-if="$slots.center" class="vk-topbar__center">
      <slot name="center" />
    </div>
    <div class="vk-topbar__right">
      <slot name="right" />
    </div>
    <div
      v-if="clampedProgress !== null"
      class="vk-topbar__progress"
      :style="{ width: `${clampedProgress}%` }"
    />
  </div>
</template>
