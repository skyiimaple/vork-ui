<script setup lang="ts">
import { ref } from 'vue'
import { VBadge, VButton, VFileDropzone, useToast } from 'vork-ui'

const toast = useToast()
const files = ref<File[]>([])

function onSelect(selected: File[]) {
  files.value = selected
  toast.success(`已选择 ${selected.length} 个文件`)
}

function onError(message: string) {
  toast.error(message)
}
</script>

<template>
  <div class="drop-demo">
    <v-file-dropzone
      accept=".svg,.png,.jpg,.json,.md"
      :max-size-bytes="2 * 1024 * 1024"
      multiple
      title="点击或拖拽 SVG / 图片 / JSON 文件到此处"
      hint="单文件不超过 2 MB，支持多选"
      @select="onSelect"
      @error="onError"
    />

    <div v-if="files.length" class="drop-demo__list">
      <div class="drop-demo__head">
        <v-badge tone="accent">已选 {{ files.length }} 个文件</v-badge>
        <v-button size="sm" variant="ghost" @click="files = []">清空列表</v-button>
      </div>
      <ul class="drop-demo__items">
        <li v-for="file in files" :key="`${file.name}-${file.size}`" class="drop-demo__item">
          <span>{{ file.name }}</span>
          <span class="drop-demo__size">{{ (file.size / 1024).toFixed(1) }} KB</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.drop-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.drop-demo__list {
  padding: 12px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-md);
  background: var(--vk-bg-surface);
}

.drop-demo__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.drop-demo__items {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.drop-demo__item {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--vk-text-primary);
}

.drop-demo__size {
  font-family: var(--vk-font-mono);
  color: var(--vk-text-muted);
}
</style>
