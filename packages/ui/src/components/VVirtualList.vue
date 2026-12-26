<script setup lang="ts">
import { ref } from 'vue'
import { useVirtualList, type VirtualScrollAlign } from '../composables/use-virtual-list'
import VEmptyState from './VEmptyState.vue'

export interface VVirtualListProps {
  items: readonly unknown[]
  height?: string
  itemHeight?: number
  overscan?: number
  dynamic?: boolean
  itemKey?: string | ((item: unknown, index: number) => string | number)
  emptyText?: string
  bordered?: boolean
}

const props = withDefaults(defineProps<VVirtualListProps>(), {
  height: '360px',
  itemHeight: 44,
  overscan: 6,
  dynamic: false,
  itemKey: 'id',
  emptyText: '暂无数据',
  bordered: true,
})

const containerRef = ref<HTMLElement | null>(null)

function resolveItemKey(item: unknown, index: number): string | number {
  if (typeof props.itemKey === 'function') return props.itemKey(item, index)
  if (item && typeof item === 'object' && props.itemKey in item) {
    const val = (item as Record<string, unknown>)[props.itemKey]
    if (typeof val === 'string' || typeof val === 'number') return val
  }
  return index
}

const {
  visibleItems,
  topPadding,
  bottomPadding,
  measureItem,
  invalidateHeights,
  scrollToIndex,
  scrollToOffset,
} = useVirtualList({
  items: () => props.items,
  containerRef,
  itemHeight: () => props.itemHeight,
  overscan: () => props.overscan,
  dynamic: () => props.dynamic,
  getItemKey: resolveItemKey,
})

defineExpose({
  scrollToIndex: (
    index: number,
    options?: { align?: VirtualScrollAlign; behavior?: ScrollBehavior },
  ) => scrollToIndex(index, options),
  scrollToOffset,
  invalidateHeights,
})
</script>

<template>
  <div
    ref="containerRef"
    class="vk-virtual-list"
    :class="{ 'vk-virtual-list--bordered': bordered }"
    :style="{ height }"
  >
    <template v-if="items.length === 0">
      <slot name="empty">
        <v-empty-state :title="emptyText" />
      </slot>
    </template>
    <div
      v-else
      class="vk-virtual-list__spacer"
      :style="{ paddingTop: `${topPadding}px`, paddingBottom: `${bottomPadding}px` }"
    >
      <div
        v-for="entry in visibleItems"
        :key="String(entry.key)"
        :ref="dynamic ? (el) => measureItem(entry.index, el as Element | null) : undefined"
        class="vk-virtual-list__item"
        :style="!dynamic ? { height: `${itemHeight}px` } : undefined"
      >
        <slot :item="entry.item" :index="entry.index" />
      </div>
    </div>
  </div>
</template>
