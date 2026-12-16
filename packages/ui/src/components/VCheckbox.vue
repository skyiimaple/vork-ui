<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import VIcon from '../icons/VIcon.vue'

defineOptions({ inheritAttrs: false })

export interface VCheckboxProps {
  modelValue?: boolean
  indeterminate?: boolean
  disabled?: boolean
  label?: string
  description?: string
}

const props = withDefaults(defineProps<VCheckboxProps>(), {
  modelValue: false,
  indeterminate: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

const attrs = useAttrs()

const labelAttrs = computed(() => ({
  class: attrs.class,
  style: attrs.style,
}))

const inputAttrs = computed(() => {
  const rest: Record<string, unknown> = {}
  for (const [key, val] of Object.entries(attrs)) {
    if (key !== 'class' && key !== 'style') {
      rest[key] = val
    }
  }
  return rest
})

function handleChange(event: Event) {
  if (props.disabled) return
  const checked = (event.target as HTMLInputElement).checked
  emit('update:modelValue', checked)
  emit('change', checked)
}
</script>

<template>
  <label v-bind="labelAttrs" class="vk-checkbox" :class="{ 'vk-checkbox--disabled': disabled }">
    <span
      class="vk-checkbox__box"
      :class="{ 'vk-checkbox__box--checked': modelValue || indeterminate }"
    >
      <input
        v-bind="inputAttrs"
        type="checkbox"
        class="vk-checkbox__input"
        :checked="modelValue"
        :indeterminate="indeterminate"
        :data-state="indeterminate ? 'indeterminate' : modelValue ? 'checked' : 'unchecked'"
        :disabled="disabled"
        @change="handleChange"
      />
      <v-icon v-if="indeterminate" name="minus" :size="12" :stroke-width="2.5" />
      <v-icon v-else-if="modelValue" name="check" :size="12" :stroke-width="2.5" />
    </span>
    <span v-if="label || description || $slots.default" class="vk-checkbox__text">
      <slot>{{ label }}</slot>
      <span v-if="description" class="vk-checkbox__desc">{{ description }}</span>
    </span>
  </label>
</template>
