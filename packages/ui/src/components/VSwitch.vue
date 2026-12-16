<script setup lang="ts">
export interface VSwitchProps {
  modelValue?: boolean
  disabled?: boolean
  size?: 'sm' | 'md'
  label?: string
}

const props = withDefaults(defineProps<VSwitchProps>(), {
  modelValue: false,
  disabled: false,
  size: 'md',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

function toggle() {
  if (props.disabled) return
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<template>
  <label class="vk-switch-row" :class="{ 'vk-switch-row--disabled': disabled }">
    <button
      type="button"
      role="switch"
      class="vk-switch"
      :class="[`vk-switch--${size}`, { 'vk-switch--checked': modelValue }]"
      :aria-checked="modelValue"
      :aria-label="label"
      :disabled="disabled"
      @click="toggle"
    >
      <span class="vk-switch__thumb" />
    </button>
    <span v-if="label || $slots.default" class="vk-checkbox__text">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
