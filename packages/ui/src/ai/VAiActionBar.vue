<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import VIcon from '../icons/VIcon.vue'

export type AiFeedbackValue = 'up' | 'down' | null

export interface VAiActionBarProps {
  copyText?: string
  showCopy?: boolean
  showRegenerate?: boolean
  showFeedback?: boolean
  feedback?: AiFeedbackValue
  tokens?: number
  durationMs?: number
  model?: string
}

const props = withDefaults(defineProps<VAiActionBarProps>(), {
  showCopy: true,
  showRegenerate: true,
  showFeedback: true,
  feedback: null,
})

const emit = defineEmits<{
  copy: []
  regenerate: []
  'update:feedback': [value: AiFeedbackValue]
}>()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

const formattedDuration = computed(() => {
  if (props.durationMs === undefined || Number.isNaN(props.durationMs)) return ''
  return props.durationMs < 1000
    ? `${Math.round(props.durationMs)}ms`
    : `${(props.durationMs / 1000).toFixed(1)}s`
})

async function handleCopy() {
  if (props.copyText && typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(props.copyText)
    } catch {
      // Ignore clipboard failures
    }
  }
  copied.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    copied.value = false
  }, 1800)
  emit('copy')
}

function toggleFeedback(next: 'up' | 'down') {
  emit('update:feedback', props.feedback === next ? null : next)
}

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div class="vk-ai-actions">
    <div class="vk-ai-actions__btns">
      <button v-if="showCopy" type="button" class="vk-ai-actions__btn" @click="handleCopy">
        <v-icon :name="copied ? 'check' : 'copy'" :size="13" />
        <span>{{ copied ? '已复制' : '复制' }}</span>
      </button>

      <button
        v-if="showRegenerate"
        type="button"
        class="vk-ai-actions__btn"
        @click="emit('regenerate')"
      >
        <v-icon name="rotate-cw" :size="13" />
        <span>重新生成</span>
      </button>

      <template v-if="showFeedback">
        <button
          type="button"
          class="vk-ai-actions__btn"
          :class="{ 'vk-ai-actions__btn--active': feedback === 'up' }"
          aria-label="有帮助"
          :aria-pressed="feedback === 'up'"
          @click="toggleFeedback('up')"
        >
          <v-icon name="thumbs-up" :size="13" />
        </button>

        <button
          type="button"
          class="vk-ai-actions__btn"
          :class="{ 'vk-ai-actions__btn--active': feedback === 'down' }"
          aria-label="无帮助"
          :aria-pressed="feedback === 'down'"
          @click="toggleFeedback('down')"
        >
          <v-icon name="thumbs-down" :size="13" />
        </button>
      </template>

      <slot name="extra" />
    </div>

    <div v-if="model || tokens !== undefined || formattedDuration" class="vk-ai-actions__meta">
      <span v-if="model">{{ model }}</span>
      <span v-if="tokens !== undefined">{{ tokens }} tokens</span>
      <span v-if="formattedDuration">{{ formattedDuration }}</span>
    </div>
  </div>
</template>
