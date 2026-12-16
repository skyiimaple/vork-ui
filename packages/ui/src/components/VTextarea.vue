<script setup lang="ts">
import { computed, ref, useAttrs } from 'vue'

defineOptions({ inheritAttrs: false })

export interface VTextareaProps {
  modelValue?: string
  rows?: number
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  invalid?: boolean
  mono?: boolean
  maxlength?: number
  showCount?: boolean
  id?: string
  name?: string
}

const props = withDefaults(defineProps<VTextareaProps>(), {
  modelValue: '',
  rows: 3,
  disabled: false,
  readonly: false,
  invalid: false,
  mono: false,
  showCount: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const textareaRef = ref<HTMLTextAreaElement | null>(null)
const length = computed(() => props.modelValue.length)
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

function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}

defineExpose({
  focus: () => textareaRef.value?.focus(),
})
</script>

<template>
  <div v-bind="rootAttrs" class="vk-textarea-wrap">
    <textarea
      :id="id"
      ref="textareaRef"
      v-bind="controlAttrs"
      :name="name"
      :rows="rows"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      :aria-invalid="invalid ? 'true' : undefined"
      class="vk-textarea"
      :class="{ 'vk-textarea--mono': mono, 'vk-textarea--invalid': invalid }"
      @input="handleInput"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
    />
    <span v-if="showCount" class="vk-textarea__count">
      {{ maxlength ? `${length} / ${maxlength}` : length }}
    </span>
  </div>
</template>
