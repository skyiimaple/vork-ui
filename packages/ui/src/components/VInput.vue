<script setup lang="ts">
import { computed, ref, useAttrs } from 'vue'
import VIcon from '../icons/VIcon.vue'

defineOptions({ inheritAttrs: false })

export type InputSize = 'sm' | 'md' | 'lg'

export interface VInputProps {
  modelValue?: string | number
  type?: string
  placeholder?: string
  size?: InputSize
  disabled?: boolean
  readonly?: boolean
  clearable?: boolean
  prefixIcon?: string
  suffixIcon?: string
  invalid?: boolean
  mono?: boolean
  id?: string
  name?: string
  autocomplete?: string
}

const props = withDefaults(defineProps<VInputProps>(), {
  modelValue: '',
  type: 'text',
  size: 'md',
  disabled: false,
  readonly: false,
  clearable: false,
  invalid: false,
  mono: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  clear: []
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const showPassword = ref(false)
const inputRef = ref<HTMLInputElement | null>(null)
const attrs = useAttrs()

const rootAttrs = computed(() => ({
  class: attrs.class,
  style: attrs.style,
}))

const controlAttrs = computed(() => {
  const rest: Record<string, unknown> = {}
  for (const [key, val] of Object.entries(attrs)) {
    if (key !== 'class' && key !== 'style') {
      rest[key] = val
    }
  }
  return rest
})

const isPassword = computed(() => props.type === 'password')
const actualType = computed(() => {
  if (!isPassword.value) return props.type
  return showPassword.value ? 'text' : 'password'
})

const hasValue = computed(() => String(props.modelValue ?? '').length > 0)

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

function handleClear() {
  emit('update:modelValue', '')
  emit('clear')
  inputRef.value?.focus()
}

defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
})
</script>

<template>
  <div
    v-bind="rootAttrs"
    class="vk-input-wrap"
    :class="[
      `vk-input-wrap--${size}`,
      { 'vk-input-wrap--invalid': invalid, 'vk-input-wrap--disabled': disabled },
    ]"
  >
    <v-icon v-if="prefixIcon" :name="prefixIcon" :size="15" />
    <input
      :id="id"
      ref="inputRef"
      v-bind="controlAttrs"
      :type="actualType"
      :name="name"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :autocomplete="autocomplete"
      :aria-invalid="invalid ? 'true' : undefined"
      class="vk-input-wrap__control"
      :class="{ 'vk-input-wrap__control--mono': mono }"
      @input="handleInput"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
    />
    <button
      v-if="clearable && hasValue && !disabled && !readonly"
      type="button"
      class="vk-input-wrap__action"
      aria-label="清空输入"
      @click="handleClear"
    >
      <v-icon name="x" :size="14" />
    </button>
    <button
      v-if="isPassword && !disabled"
      type="button"
      class="vk-input-wrap__action"
      :aria-label="showPassword ? '隐藏密码' : '显示密码'"
      @click="showPassword = !showPassword"
    >
      <v-icon :name="showPassword ? 'eye-off' : 'eye'" :size="14" />
    </button>
    <v-icon v-else-if="suffixIcon" :name="suffixIcon" :size="15" />
  </div>
</template>
