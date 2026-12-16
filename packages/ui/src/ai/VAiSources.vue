<script setup lang="ts">
import { computed, ref } from 'vue'
import VButton from '../components/VButton.vue'
import VIcon from '../icons/VIcon.vue'

export interface VAiSourceItem {
  id: string
  title: string
  url?: string
  domain?: string
  snippet?: string
  score?: number
}

export interface VAiSourcesProps {
  items: readonly VAiSourceItem[]
  title?: string
  layout?: 'pills' | 'cards'
  maxVisible?: number
}

const props = withDefaults(defineProps<VAiSourcesProps>(), {
  title: '参考来源',
  layout: 'pills',
  maxVisible: 6,
})

const emit = defineEmits<{
  select: [item: VAiSourceItem]
}>()

const expanded = ref(false)

const visibleItems = computed(() =>
  expanded.value || props.items.length <= props.maxVisible
    ? props.items
    : props.items.slice(0, props.maxVisible),
)

const hiddenCount = computed(() => Math.max(0, props.items.length - visibleItems.value.length))

function safeHttpUrl(url?: string): string | undefined {
  if (!url) return undefined
  return /^https?:\/\//i.test(url.trim()) ? url.trim() : undefined
}

function handleClick(item: VAiSourceItem) {
  emit('select', item)
}
</script>

<template>
  <section v-if="items.length" class="vk-ai-sources" :aria-label="title">
    <div class="vk-ai-sources__head">
      <v-icon name="book-open" :size="14" />
      <span>{{ title }} ({{ items.length }})</span>
      <v-button
        v-if="items.length > maxVisible"
        size="sm"
        variant="ghost"
        @click="expanded = !expanded"
      >
        {{ expanded ? '收起' : `展开其余 ${hiddenCount} 条` }}
      </v-button>
    </div>

    <div v-if="layout === 'pills'" class="vk-ai-sources__pills">
      <template v-for="(item, idx) in visibleItems" :key="item.id">
        <a
          v-if="safeHttpUrl(item.url)"
          class="vk-ai-sources__pill"
          :href="safeHttpUrl(item.url)"
          target="_blank"
          rel="noopener noreferrer"
          @click="handleClick(item)"
        >
          <span class="vk-ai-sources__index">{{ idx + 1 }}</span>
          <span class="vk-ai-sources__label">{{ item.title }}</span>
          <v-icon name="external-link" :size="12" class="vk-ai-muted" />
        </a>
        <button v-else type="button" class="vk-ai-sources__pill" @click="handleClick(item)">
          <span class="vk-ai-sources__index">{{ idx + 1 }}</span>
          <span class="vk-ai-sources__label">{{ item.title }}</span>
        </button>
      </template>
    </div>

    <div v-else class="vk-ai-sources__cards">
      <button
        v-for="(item, idx) in visibleItems"
        :key="item.id"
        type="button"
        class="vk-ai-sources__card"
        @click="handleClick(item)"
      >
        <div class="vk-ai-sources__card-top">
          <span class="vk-ai-sources__index">{{ idx + 1 }}</span>
          <span class="vk-ai-sources__label">{{ item.title }}</span>
        </div>
        <div v-if="item.snippet" class="vk-ai-sources__card-snippet">{{ item.snippet }}</div>
        <div class="vk-ai-sources__card-meta">
          <span>{{ item.domain || safeHttpUrl(item.url) || '本地知识库' }}</span>
          <span v-if="item.score !== undefined">相关度 {{ Math.round(item.score * 100) }}%</span>
        </div>
      </button>
    </div>
  </section>
</template>
