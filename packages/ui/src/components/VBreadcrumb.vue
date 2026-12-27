<script setup lang="ts">
import { computed } from 'vue'
import VIcon from '../icons/VIcon.vue'

export interface VBreadcrumbItem {
  key: string
  label: string
  icon?: string
  href?: string
  disabled?: boolean
}

export interface VBreadcrumbProps {
  items: readonly VBreadcrumbItem[]
  separatorIcon?: string
  maxItems?: number
}

const props = withDefaults(defineProps<VBreadcrumbProps>(), {
  separatorIcon: 'chevron-right',
  maxItems: 0,
})

const emit = defineEmits<{
  select: [item: VBreadcrumbItem, index: number]
}>()

interface RenderedBreadcrumbEntry {
  kind: 'item' | 'ellipsis'
  item?: VBreadcrumbItem
  originalIndex: number
}

const entries = computed<RenderedBreadcrumbEntry[]>(() => {
  const list = props.items
  if (!props.maxItems || props.maxItems < 3 || list.length <= props.maxItems) {
    return list.map((item, idx) => ({ kind: 'item', item, originalIndex: idx }))
  }
  const tailCount = props.maxItems - 2
  const head = list[0]!
  const tail = list.slice(list.length - tailCount)
  return [
    { kind: 'item', item: head, originalIndex: 0 },
    { kind: 'ellipsis', originalIndex: -1 },
    ...tail.map((item, idx) => ({
      kind: 'item' as const,
      item,
      originalIndex: list.length - tailCount + idx,
    })),
  ]
})

function handleSelect(item: VBreadcrumbItem, index: number, event: MouseEvent) {
  if (item.disabled || index === props.items.length - 1) return
  if (!item.href) {
    event.preventDefault()
  }
  emit('select', item, index)
}
</script>

<template>
  <nav class="vk-breadcrumb" aria-label="面包屑导航">
    <ol class="vk-breadcrumb__list">
      <li
        v-for="(entry, pos) in entries"
        :key="entry.kind === 'ellipsis' ? 'ellipsis' : entry.item!.key"
        class="vk-breadcrumb__item"
      >
        <span v-if="pos > 0" class="vk-breadcrumb__sep" aria-hidden="true">
          <v-icon :name="separatorIcon" :size="13" />
        </span>

        <span v-if="entry.kind === 'ellipsis'" class="vk-breadcrumb__ellipsis" aria-hidden="true">
          …
        </span>

        <span
          v-else-if="entry.originalIndex === items.length - 1"
          class="vk-breadcrumb__current"
          aria-current="page"
        >
          <v-icon v-if="entry.item!.icon" :name="entry.item!.icon" :size="14" />
          <span class="vk-breadcrumb__label">{{ entry.item!.label }}</span>
        </span>

        <a
          v-else-if="entry.item!.href && !entry.item!.disabled"
          :href="entry.item!.href"
          class="vk-breadcrumb__link"
          @click="handleSelect(entry.item!, entry.originalIndex, $event)"
        >
          <v-icon v-if="entry.item!.icon" :name="entry.item!.icon" :size="14" />
          <span class="vk-breadcrumb__label">{{ entry.item!.label }}</span>
        </a>

        <button
          v-else
          type="button"
          class="vk-breadcrumb__link"
          :disabled="entry.item!.disabled"
          @click="handleSelect(entry.item!, entry.originalIndex, $event)"
        >
          <v-icon v-if="entry.item!.icon" :name="entry.item!.icon" :size="14" />
          <span class="vk-breadcrumb__label">{{ entry.item!.label }}</span>
        </button>
      </li>
    </ol>
  </nav>
</template>
