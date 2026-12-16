<script setup lang="ts">
import { ref } from 'vue'
import VIcon from '../icons/VIcon.vue'

export interface VFileDropzoneProps {
  accept?: string
  maxSizeBytes?: number
  multiple?: boolean
  disabled?: boolean
  title?: string
  hint?: string
}

const props = withDefaults(defineProps<VFileDropzoneProps>(), {
  multiple: false,
  disabled: false,
  title: '点击或拖拽文件到此区域',
  hint: '支持本地文件读取',
})

const emit = defineEmits<{
  select: [files: File[]]
  error: [message: string]
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const dragging = ref(false)

function matchesAccept(file: File): boolean {
  if (!props.accept) return true
  const rules = props.accept
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
  if (!rules.length) return true
  const fileName = file.name.toLowerCase()
  const mime = file.type.toLowerCase()
  return rules.some((rule) => {
    if (rule.startsWith('.')) return fileName.endsWith(rule)
    if (rule.endsWith('/*')) return mime.startsWith(rule.slice(0, -1))
    return mime === rule
  })
}

function processFiles(fileList: FileList | null) {
  if (props.disabled || !fileList?.length) return
  const candidates = props.multiple ? Array.from(fileList) : [fileList[0]!]
  const accepted: File[] = []

  for (const file of candidates) {
    if (!matchesAccept(file)) {
      emit('error', `不支持的文件类型：${file.name}`)
      continue
    }
    if (props.maxSizeBytes && file.size > props.maxSizeBytes) {
      emit('error', `文件过大：${file.name}`)
      continue
    }
    accepted.push(file)
  }

  if (accepted.length) emit('select', accepted)
}

function handleDrop(event: DragEvent) {
  dragging.value = false
  processFiles(event.dataTransfer?.files ?? null)
}

function handleInputChange(event: Event) {
  const input = event.target as HTMLInputElement
  processFiles(input.files)
  input.value = ''
}

function openPicker() {
  if (!props.disabled) inputRef.value?.click()
}
</script>

<template>
  <div
    class="vk-dropzone"
    :class="{ 'vk-dropzone--dragging': dragging, 'vk-dropzone--disabled': disabled }"
    role="button"
    tabindex="0"
    @click="openPicker"
    @keydown.enter.prevent="openPicker"
    @keydown.space.prevent="openPicker"
    @dragover.prevent="dragging = !disabled"
    @dragleave="dragging = false"
    @drop.prevent="handleDrop"
  >
    <input
      ref="inputRef"
      type="file"
      class="vk-dropzone__input"
      :accept="accept"
      :multiple="multiple"
      :disabled="disabled"
      @change="handleInputChange"
    />
    <v-icon name="upload-beam" :size="28" />
    <div class="vk-dropzone__title">{{ title }}</div>
    <div class="vk-dropzone__hint">{{ hint }}</div>
  </div>
</template>
