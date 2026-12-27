<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import {
  useMessage,
  type MessageItem,
  type MessageOffset,
  type MessagePlacement,
  type MessageTone,
} from '../composables/use-message'
import VIcon from '../icons/VIcon.vue'
import VIconButton from './VIconButton.vue'

export interface VMessageHostProps {
  placement?: MessagePlacement
  offset?: MessageOffset
  maxCount?: number
}

const props = withDefaults(defineProps<VMessageHostProps>(), {
  placement: 'top',
  offset: undefined,
  maxCount: undefined,
})

const { items, dismiss } = useMessage()

const toneIcons: Record<MessageTone, string> = {
  info: 'info',
  success: 'check-draw',
  warning: 'alert-beacon',
  error: 'circle-x',
  loading: 'loading-orbit',
}

function normalizeOffset(value: MessageOffset | undefined, fallback: string): string {
  if (value === undefined || value === '') return fallback
  if (typeof value === 'number') return `${value}px`
  return value.trim() || fallback
}

interface MessageGroup {
  key: string
  placement: MessagePlacement
  style: CSSProperties
  items: readonly MessageItem[]
}

const visibleItems = computed(() => {
  if (!props.maxCount || props.maxCount <= 0) return items.value
  return items.value.slice(-props.maxCount)
})

const groups = computed<MessageGroup[]>(() => {
  const map = new Map<
    string,
    { placement: MessagePlacement; style: CSSProperties; items: MessageItem[] }
  >()

  for (const item of visibleItems.value) {
    const placement = item.placement ?? props.placement
    const rawOffset = item.offset ?? props.offset
    const fallback = placement === 'center' ? '50%' : '20px'
    const resolvedOffset = normalizeOffset(rawOffset, fallback)
    const key = `${placement}:${resolvedOffset}`

    let group = map.get(key)
    if (!group) {
      const style: CSSProperties =
        placement === 'bottom' ? { bottom: resolvedOffset } : { top: resolvedOffset }
      group = { placement, style, items: [] }
      map.set(key, group)
    }
    group.items.push(item)
  }

  return Array.from(map.entries()).map(([key, group]) => ({
    key,
    ...group,
  }))
})
</script>

<template>
  <teleport to="body">
    <transition-group
      v-for="group in groups"
      :key="group.key"
      :name="`vk-message-${group.placement}`"
      tag="div"
      class="vk-message-host"
      :class="`vk-message-host--${group.placement}`"
      :style="group.style"
      aria-live="polite"
    >
      <div
        v-for="item in group.items"
        :key="item.id"
        class="vk-message"
        :class="`vk-message--${item.tone}`"
        role="status"
      >
        <v-icon class="vk-message__icon" :name="toneIcons[item.tone]" :size="16" />
        <span class="vk-message__content">{{ item.content }}</span>
        <v-icon-button
          v-if="item.closable"
          class="vk-message__close"
          icon="x"
          label="关闭消息"
          size="sm"
          @click="dismiss(item.id)"
        />
      </div>
    </transition-group>
  </teleport>
</template>
