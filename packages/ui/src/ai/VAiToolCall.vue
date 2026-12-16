<script setup lang="ts">
import { computed, ref, useSlots, watch } from 'vue'
import VBadge, { type BadgeTone } from '../components/VBadge.vue'
import VIcon from '../icons/VIcon.vue'

export type AiToolCallStatus = 'pending' | 'running' | 'success' | 'error'

export interface VAiToolCallProps {
  name: string
  status?: AiToolCallStatus
  summary?: string
  input?: unknown
  output?: unknown
  error?: string
  durationMs?: number
  open?: boolean
  defaultOpen?: boolean
}

const props = withDefaults(defineProps<VAiToolCallProps>(), {
  status: 'success',
  open: undefined,
  defaultOpen: false,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const slots = useSlots()
const internalOpen = ref(props.defaultOpen)

watch(
  () => props.open,
  (val) => {
    if (val !== undefined) internalOpen.value = val
  },
)

const isOpen = computed(() => (props.open !== undefined ? props.open : internalOpen.value))

const hasDetails = computed(
  () =>
    props.input !== undefined ||
    props.output !== undefined ||
    Boolean(props.error) ||
    Boolean(slots.input) ||
    Boolean(slots.output) ||
    Boolean(slots.extra),
)

const statusConfig = computed<{ label: string; tone: BadgeTone; icon: string; pulse: boolean }>(
  () => {
    if (props.status === 'pending') {
      return { label: '等待中', tone: 'default', icon: 'clock', pulse: false }
    }
    if (props.status === 'running') {
      return { label: '执行中', tone: 'info', icon: 'ai-tool-run', pulse: true }
    }
    if (props.status === 'error') {
      return { label: '失败', tone: 'danger', icon: 'circle-x', pulse: false }
    }
    return { label: '已完成', tone: 'success', icon: 'wrench', pulse: false }
  },
)

const formattedDuration = computed(() => {
  if (props.durationMs === undefined || Number.isNaN(props.durationMs)) return ''
  return props.durationMs < 1000
    ? `${Math.round(props.durationMs)}ms`
    : `${(props.durationMs / 1000).toFixed(2)}s`
})

function formatPayload(value: unknown): string {
  if (typeof value === 'string') return value
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}

function toggle() {
  if (!hasDetails.value) return
  const next = !isOpen.value
  internalOpen.value = next
  emit('update:open', next)
}
</script>

<template>
  <div class="vk-ai-tool">
    <button
      type="button"
      class="vk-ai-tool__head"
      :disabled="!hasDetails"
      :aria-expanded="hasDetails ? isOpen : undefined"
      @click="toggle"
    >
      <span class="vk-ai-tool__left">
        <v-icon :name="statusConfig.icon" :size="15" />
        <span class="vk-ai-tool__name">{{ name }}</span>
        <span v-if="summary" class="vk-ai-tool__summary">{{ summary }}</span>
      </span>

      <span class="vk-ai-tool__right">
        <span v-if="formattedDuration" class="vk-ai-tool__duration">{{ formattedDuration }}</span>
        <v-badge :tone="statusConfig.tone" dot :pulse="statusConfig.pulse">
          {{ statusConfig.label }}
        </v-badge>
        <v-icon
          v-if="hasDetails"
          name="chevron-down"
          :size="14"
          class="vk-ai-thinking__chevron"
          :class="{ 'vk-ai-thinking__chevron--open': isOpen }"
        />
      </span>
    </button>

    <div v-if="isOpen && hasDetails" class="vk-ai-tool__body">
      <div v-if="input !== undefined || $slots.input">
        <div class="vk-ai-tool__block-label">输入参数</div>
        <slot name="input">
          <pre class="vk-ai-tool__pre">{{ formatPayload(input) }}</pre>
        </slot>
      </div>

      <div v-if="output !== undefined || $slots.output">
        <div class="vk-ai-tool__block-label">返回结果</div>
        <slot name="output">
          <pre class="vk-ai-tool__pre">{{ formatPayload(output) }}</pre>
        </slot>
      </div>

      <div v-if="error" role="alert" class="vk-ai-tool__error">{{ error }}</div>

      <slot name="extra" />
    </div>
  </div>
</template>
