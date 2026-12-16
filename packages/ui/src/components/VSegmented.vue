<script setup lang="ts">
import VIcon from '../icons/VIcon.vue'

export type SegmentedValue = string | number

export interface VSegmentedOption {
  label: string
  value: SegmentedValue
  count?: number
  icon?: string
  disabled?: boolean
}

export interface VSegmentedProps {
  modelValue: SegmentedValue
  options: readonly VSegmentedOption[]
  size?: 'sm' | 'md'
}

withDefaults(defineProps<VSegmentedProps>(), {
  size: 'md',
})

const emit = defineEmits<{
  'update:modelValue': [value: SegmentedValue]
  change: [value: SegmentedValue]
}>()

function select(option: VSegmentedOption) {
  if (option.disabled) return
  emit('update:modelValue', option.value)
  emit('change', option.value)
}
</script>

<template>
  <div class="vk-segmented" :class="`vk-segmented--${size}`" role="tablist">
    <button
      v-for="option in options"
      :key="String(option.value)"
      type="button"
      role="tab"
      class="vk-segmented__item"
      :class="{ 'vk-segmented__item--active': modelValue === option.value }"
      :aria-selected="modelValue === option.value"
      :disabled="option.disabled"
      @click="select(option)"
    >
      <v-icon v-if="option.icon" :name="option.icon" :size="14" />
      <span>{{ option.label }}</span>
      <span v-if="option.count !== undefined" class="vk-segmented__count"
        >({{ option.count }})</span
      >
    </button>
  </div>
</template>
