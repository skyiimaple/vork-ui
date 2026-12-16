<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import VIcon from '../icons/VIcon.vue'
import VButton from './VButton.vue'
import VPopover from './VPopover.vue'

export interface VTextClampProps {
  text: string
  lines?: number
  mode?: 'inline' | 'fade' | 'popover'
  expanded?: boolean
  collapsible?: boolean
  fadeBg?: 'surface' | 'canvas' | 'elevated'
  expandText?: string
  collapseText?: string
  copyable?: boolean
}

const props = withDefaults(defineProps<VTextClampProps>(), {
  lines: 3,
  mode: 'inline',
  expanded: undefined,
  collapsible: true,
  fadeBg: 'surface',
  expandText: '展开',
  collapseText: '收起',
  copyable: true,
})

const emit = defineEmits<{
  'update:expanded': [value: boolean]
}>()

const bodyRef = ref<HTMLElement | null>(null)
const internalExpanded = ref(false)
const overflowed = ref(false)
const copied = ref(false)
let observer: ResizeObserver | null = null
let copyTimer: ReturnType<typeof setTimeout> | null = null

const isExpanded = computed(() =>
  props.expanded !== undefined ? props.expanded : internalExpanded.value,
)

const clampStyle = computed(() => {
  if (isExpanded.value && props.mode !== 'popover') return undefined
  return {
    WebkitLineClamp: String(props.lines),
  }
})

function measureOverflow() {
  const el = bodyRef.value
  if (!el) return
  overflowed.value = el.scrollHeight > el.clientHeight + 1
}

function toggleExpanded() {
  const next = !isExpanded.value
  if (!next && !props.collapsible) return
  internalExpanded.value = next
  emit('update:expanded', next)
  if (!next && typeof window !== 'undefined' && bodyRef.value) {
    const rect = bodyRef.value.getBoundingClientRect()
    if (rect.top < 0 && typeof bodyRef.value.scrollIntoView === 'function') {
      bodyRef.value.scrollIntoView({ block: 'nearest' })
    }
  }
}

async function copyFullText() {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(props.text)
    } catch {
      // Ignore clipboard failures
    }
  }
  copied.value = true
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 1500)
}

watch(
  () => [props.text, props.lines, isExpanded.value],
  async () => {
    if (!isExpanded.value) {
      await nextTick()
      measureOverflow()
    }
  },
)

onMounted(() => {
  measureOverflow()
  if (typeof ResizeObserver !== 'undefined' && bodyRef.value) {
    observer = new ResizeObserver(() => {
      if (!isExpanded.value) measureOverflow()
    })
    observer.observe(bodyRef.value)
  }
})

onUnmounted(() => {
  observer?.disconnect()
  if (copyTimer) clearTimeout(copyTimer)
})

defineExpose({
  recheckOverflow: measureOverflow,
  overflowed,
})
</script>

<template>
  <div class="vk-clamp">
    <div :class="{ 'vk-clamp__fade': mode === 'fade' && overflowed && !isExpanded }">
      <div
        ref="bodyRef"
        class="vk-clamp__body"
        :class="{ 'vk-clamp__body--clamped': !isExpanded || mode === 'popover' }"
        :style="clampStyle"
      >
        {{ text }}
      </div>
      <div
        v-if="mode === 'fade' && overflowed && !isExpanded"
        class="vk-clamp__mask"
        :class="`vk-clamp__mask--${fadeBg}`"
      />
    </div>

    <v-popover v-if="mode === 'popover' && overflowed" placement="bottom" width="380px">
      <template #trigger>
        <button type="button" class="vk-clamp__action">
          <span>{{ expandText }}</span>
          <v-icon name="chevron-down" :size="13" />
        </button>
      </template>
      <div style="display: flex; flex-direction: column; gap: 10px">
        <div style="max-height: 260px; overflow-y: auto; line-height: 1.6; white-space: pre-wrap">
          {{ text }}
        </div>
        <div v-if="copyable" style="display: flex; justify-content: flex-end">
          <v-button variant="outline" size="sm" @click="copyFullText">
            <v-icon :name="copied ? 'check-draw' : 'copy'" :size="13" />
            <span>{{ copied ? '已复制' : '复制全文' }}</span>
          </v-button>
        </div>
      </div>
    </v-popover>

    <button
      v-else-if="overflowed && (!isExpanded || collapsible)"
      type="button"
      class="vk-clamp__action"
      :aria-expanded="isExpanded"
      @click="toggleExpanded"
    >
      <span>{{ isExpanded ? collapseText : expandText }}</span>
      <v-icon :name="isExpanded ? 'chevron-up' : 'chevron-down'" :size="13" />
    </button>
  </div>
</template>
