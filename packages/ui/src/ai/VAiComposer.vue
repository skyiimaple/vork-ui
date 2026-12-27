<script setup lang="ts">
import { computed, ref } from 'vue'
import VButton from '../components/VButton.vue'
import VIcon from '../icons/VIcon.vue'

export interface VAiAttachment {
  id: string
  name: string
  meta?: string
  icon?: string
}

export interface VAiComposerProps {
  modelValue?: string
  placeholder?: string
  streaming?: boolean
  disabled?: boolean
  maxlength?: number
  rows?: number
  submitOnEnter?: boolean
  allowEmptySubmit?: boolean
  attachments?: readonly VAiAttachment[]
  showUpload?: boolean
  accept?: string
  multiple?: boolean
  uploadLabel?: string
  sendLabel?: string
  stopLabel?: string
}

const props = withDefaults(defineProps<VAiComposerProps>(), {
  modelValue: '',
  placeholder: '输入问题，Enter 发送，Shift + Enter 换行…',
  streaming: false,
  disabled: false,
  rows: 2,
  submitOnEnter: true,
  allowEmptySubmit: false,
  attachments: () => [],
  showUpload: false,
  multiple: true,
  uploadLabel: '添加附件',
  sendLabel: '发送',
  stopLabel: '停止',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: [value: string]
  stop: []
  removeAttachment: [id: string]
  selectFiles: [files: File[]]
}>()

const composing = ref(false)
const fileInputRef = ref<HTMLInputElement | null>(null)

function triggerFileUpload() {
  if (props.disabled) return
  fileInputRef.value?.click()
}

function handleFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const files = input.files ? Array.from(input.files) : []
  if (files.length > 0) {
    emit('selectFiles', files)
  }
  input.value = ''
}

const canSubmit = computed(() => {
  if (props.disabled || props.streaming) return false
  if (props.allowEmptySubmit) return true
  return props.modelValue.trim().length > 0 || props.attachments.length > 0
})

function onInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}

function submitValue() {
  if (!canSubmit.value) return
  emit('submit', props.modelValue.trim())
}

function onKeydown(event: KeyboardEvent) {
  if (!props.submitOnEnter) return
  if (composing.value || event.isComposing) return
  if (
    event.key === 'Enter' &&
    !event.shiftKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  ) {
    event.preventDefault()
    submitValue()
  }
}
</script>

<template>
  <div class="vk-ai-composer" :class="{ 'vk-ai-composer--disabled': disabled }">
    <div v-if="$slots.header" class="vk-ai-composer__header">
      <slot name="header" />
    </div>

    <div v-if="attachments.length" class="vk-ai-composer__attachments">
      <span v-for="item in attachments" :key="item.id" class="vk-ai-composer__chip">
        <v-icon :name="item.icon || 'paperclip'" :size="12" />
        <span>{{ item.name }}</span>
        <span v-if="item.meta" class="vk-ai-muted">{{ item.meta }}</span>
        <button
          type="button"
          class="vk-ai-composer__chip-remove"
          :aria-label="`移除 ${item.name}`"
          @click="emit('removeAttachment', item.id)"
        >
          <v-icon name="x" :size="12" />
        </button>
      </span>
    </div>

    <textarea
      class="vk-ai-composer__input"
      :value="modelValue"
      :rows="rows"
      :maxlength="maxlength"
      :placeholder="placeholder"
      :disabled="disabled"
      aria-label="AI 消息输入框"
      @input="onInput"
      @keydown="onKeydown"
      @compositionstart="composing = true"
      @compositionend="composing = false"
    />

    <div class="vk-ai-composer__toolbar">
      <div class="vk-ai-composer__tools-left">
        <template v-if="showUpload">
          <input
            ref="fileInputRef"
            type="file"
            class="vk-ai-composer__file-input"
            :accept="accept"
            :multiple="multiple"
            :disabled="disabled"
            @change="handleFileChange"
          />
          <button
            type="button"
            class="vk-ai-composer__upload-btn"
            :disabled="disabled"
            :aria-label="uploadLabel"
            :title="uploadLabel"
            @click="triggerFileUpload"
          >
            <v-icon name="plus" :size="16" />
          </button>
        </template>
        <slot name="toolbar-left" />
      </div>

      <div class="vk-ai-composer__tools-right">
        <span v-if="maxlength !== undefined" class="vk-ai-composer__count">
          {{ modelValue.length }} / {{ maxlength }}
        </span>
        <slot name="toolbar-right" />
        <v-button
          v-if="streaming"
          size="sm"
          variant="danger"
          icon="circle-stop"
          @click="emit('stop')"
        >
          {{ stopLabel }}
        </v-button>
        <v-button
          v-else
          size="sm"
          variant="primary"
          icon="send"
          :disabled="!canSubmit"
          @click="submitValue"
        >
          {{ sendLabel }}
        </v-button>
      </div>
    </div>
  </div>
</template>
