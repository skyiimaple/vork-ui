<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import VIcon from '../icons/VIcon.vue'

export interface VAiMessageListProps {
  autoScroll?: boolean
  scrollTrigger?: number | string
  threshold?: number
  showScrollToBottom?: boolean
  unreadCount?: number
  newMessageLabel?: string
  gap?: number
}

const props = withDefaults(defineProps<VAiMessageListProps>(), {
  autoScroll: true,
  threshold: 80,
  showScrollToBottom: true,
  newMessageLabel: '新消息',
  gap: 14,
})

const emit = defineEmits<{
  scrollToBottom: []
  atBottomChange: [atBottom: boolean]
}>()

const viewportRef = ref<HTMLDivElement | null>(null)
const isAtBottom = ref(true)
const internalUnread = ref(0)

const effectiveUnread = computed(() =>
  props.unreadCount !== undefined ? props.unreadCount : internalUnread.value,
)

const showJumpButton = computed(() => props.showScrollToBottom && !isAtBottom.value)

function checkAtBottom(): boolean {
  const el = viewportRef.value
  if (!el) return true
  const distance = el.scrollHeight - el.scrollTop - el.clientHeight
  return distance <= props.threshold
}

function handleScroll(): void {
  const nextAtBottom = checkAtBottom()
  if (nextAtBottom !== isAtBottom.value) {
    isAtBottom.value = nextAtBottom
    emit('atBottomChange', nextAtBottom)
  }
  if (nextAtBottom && internalUnread.value > 0) {
    internalUnread.value = 0
  }
}

function scrollToBottom(behavior: ScrollBehavior = 'smooth'): void {
  const el = viewportRef.value
  if (!el) return
  if (typeof el.scrollTo === 'function') {
    el.scrollTo({ top: el.scrollHeight, behavior })
  } else {
    el.scrollTop = el.scrollHeight
  }
  isAtBottom.value = true
  internalUnread.value = 0
  emit('scrollToBottom')
}

watch(
  () => props.scrollTrigger,
  async (nextVal, prevVal) => {
    if (nextVal === prevVal) return
    const wasAtBottom = isAtBottom.value
    await nextTick()
    if (props.autoScroll && wasAtBottom) {
      scrollToBottom('auto')
      return
    }
    const nowAtBottom = checkAtBottom()
    isAtBottom.value = nowAtBottom
    if (!nowAtBottom && props.unreadCount === undefined) {
      internalUnread.value += 1
    }
  },
)

onMounted(() => {
  void nextTick(() => {
    if (props.autoScroll) {
      scrollToBottom('auto')
    } else {
      isAtBottom.value = checkAtBottom()
    }
  })
})

defineExpose({
  scrollToBottom,
  isAtBottom,
})
</script>

<template>
  <div class="vk-ai-messages">
    <div
      ref="viewportRef"
      class="vk-ai-messages__viewport"
      :style="{ gap: `${gap}px` }"
      @scroll.passive="handleScroll"
    >
      <slot />
    </div>

    <transition name="vk-ai-jump-fade">
      <button
        v-if="showJumpButton"
        type="button"
        class="vk-ai-messages__jump"
        :class="{ 'vk-ai-messages__jump--pill': effectiveUnread > 0 }"
        :aria-label="
          effectiveUnread > 0 ? `查看 ${effectiveUnread} 条${newMessageLabel}` : '回到底部'
        "
        @click="scrollToBottom('smooth')"
      >
        <v-icon name="arrow-down" :size="16" />
        <span v-if="effectiveUnread > 0" class="vk-ai-messages__jump-label">
          {{ effectiveUnread }} 条{{ newMessageLabel }}
        </span>
      </button>
    </transition>
  </div>
</template>
