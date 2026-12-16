<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import VBadge from '../components/VBadge.vue'
import VIcon from '../icons/VIcon.vue'

export type AiThinkingStatus = 'thinking' | 'done' | 'error'

export interface VAiThinkingProps {
  title?: string
  content?: string
  status?: AiThinkingStatus
  durationMs?: number
  open?: boolean
  defaultOpen?: boolean
}

const props = withDefaults(defineProps<VAiThinkingProps>(), {
  content: '',
  status: 'done',
  open: undefined,
  defaultOpen: false,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const internalOpen = ref(props.defaultOpen)

watch(
  () => props.open,
  (val) => {
    if (val !== undefined) internalOpen.value = val
  },
)

const isOpen = computed(() => (props.open !== undefined ? props.open : internalOpen.value))

const resolvedTitle = computed(() => {
  if (props.title) return props.title
  if (props.status === 'thinking') return '深度思考中…'
  if (props.status === 'error') return '推理中断'
  return '已深度思考'
})

const formattedDuration = computed(() => {
  if (props.durationMs === undefined || Number.isNaN(props.durationMs)) return ''
  if (props.durationMs < 1000) return `${Math.round(props.durationMs)} ms`
  return `${(props.durationMs / 1000).toFixed(1)}s`
})

const statusIcon = computed(() => {
  if (props.status === 'thinking') return 'ai-thinking'
  if (props.status === 'error') return 'circle-alert'
  return 'brain-circuit'
})

function toggle() {
  const next = !isOpen.value
  internalOpen.value = next
  emit('update:open', next)
}
</script>

<template>
  <div class="vk-ai-thinking">
    <button type="button" class="vk-ai-thinking__trigger" :aria-expanded="isOpen" @click="toggle">
      <span class="vk-ai-thinking__lead">
        <v-icon :name="statusIcon" :size="15" />
        <span>{{ resolvedTitle }}</span>
        <v-badge v-if="status === 'thinking'" tone="violet" dot pulse>推理中</v-badge>
      </span>
      <span class="vk-ai-thinking__meta">
        <span v-if="formattedDuration">{{ formattedDuration }}</span>
        <slot name="extra" />
        <v-icon
          name="chevron-down"
          :size="14"
          class="vk-ai-thinking__chevron"
          :class="{ 'vk-ai-thinking__chevron--open': isOpen }"
        />
      </span>
    </button>

    <div v-if="isOpen" class="vk-ai-thinking__body">
      <slot>{{ content }}</slot>
    </div>
  </div>
</template>
