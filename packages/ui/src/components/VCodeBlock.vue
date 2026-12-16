<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import VIcon from '../icons/VIcon.vue'
import VButton from './VButton.vue'

export interface VCodeBlockProps {
  code: string
  language?: string
  title?: string
  copyable?: boolean
  maxHeight?: string
}

const props = withDefaults(defineProps<VCodeBlockProps>(), {
  language: 'text',
  copyable: true,
})

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

async function handleCopy() {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(props.code)
    } catch {
      // Ignore clipboard permission errors
    }
  }
  copied.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    copied.value = false
  }, 1800)
}

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div class="vk-codeblock">
    <div class="vk-codeblock__header">
      <span class="vk-badge vk-badge--default">{{ title || language }}</span>
      <v-button v-if="copyable" variant="ghost" size="sm" aria-label="复制代码" @click="handleCopy">
        <v-icon :name="copied ? 'check-draw' : 'copy'" :size="14" />
        <span>{{ copied ? '已复制' : '复制' }}</span>
      </v-button>
    </div>
    <pre
      class="vk-codeblock__pre"
      :style="maxHeight ? { maxHeight } : undefined"
    ><code>{{ code }}</code></pre>
  </div>
</template>
