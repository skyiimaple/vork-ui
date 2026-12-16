<script setup lang="ts">
export type FilterValue = string | number

export interface VFilterPillOption {
  label: string
  value: FilterValue
  count?: number
  disabled?: boolean
}

export interface VFilterPillsProps {
  modelValue: FilterValue | readonly FilterValue[]
  options: readonly VFilterPillOption[]
  multiple?: boolean
}

const props = withDefaults(defineProps<VFilterPillsProps>(), {
  multiple: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: FilterValue | FilterValue[]]
  change: [value: FilterValue | FilterValue[]]
}>()

function isSelected(value: FilterValue): boolean {
  if (Array.isArray(props.modelValue)) return props.modelValue.includes(value)
  return props.modelValue === value
}

function toggle(option: VFilterPillOption) {
  if (option.disabled) return
  if (!props.multiple) {
    emit('update:modelValue', option.value)
    emit('change', option.value)
    return
  }
  const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
  const idx = current.indexOf(option.value)
  if (idx >= 0) current.splice(idx, 1)
  else current.push(option.value)
  emit('update:modelValue', current)
  emit('change', current)
}
</script>

<template>
  <div class="vk-filter-pills" role="group">
    <button
      v-for="option in options"
      :key="String(option.value)"
      type="button"
      class="vk-filter-pill"
      :class="{ 'vk-filter-pill--active': isSelected(option.value) }"
      :aria-pressed="isSelected(option.value)"
      :disabled="option.disabled"
      @click="toggle(option)"
    >
      <span>{{ option.label }}</span>
      <span v-if="option.count !== undefined" class="vk-segmented__count">{{ option.count }}</span>
    </button>
  </div>
</template>
