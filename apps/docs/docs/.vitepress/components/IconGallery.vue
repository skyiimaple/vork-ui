<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  MOTION_ICONS,
  STATIC_ICONS,
  VBadge,
  VEmptyState,
  VIcon,
  VInput,
  VMotionSvg,
  VSegmented,
  useToast,
} from 'vork-ui'

type FilterKind = 'all' | 'ai' | 'static' | 'motion'

const toast = useToast()

const AI_STATIC_ICON_SET = new Set([
  'audio-lines',
  'blocks',
  'bookmark-check',
  'bot',
  'bot-message-square',
  'brain',
  'brain-circuit',
  'cable',
  'camera',
  'circle-stop',
  'coins',
  'git-branch',
  'history',
  'layers',
  'lightbulb',
  'message-square',
  'message-square-plus',
  'messages-square',
  'mic',
  'mic-off',
  'paperclip',
  'pin',
  'quote',
  'radar',
  'scan-text',
  'send',
  'share-2',
  'sparkles',
  'split',
  'thumbs-down',
  'thumbs-up',
  'volume-2',
  'wand-sparkles',
  'workflow',
  'wrench',
])

const staticNames = Object.keys(STATIC_ICONS).sort()
const motionNames = Object.keys(MOTION_ICONS).sort()
const aiStaticNames = staticNames.filter((name) => AI_STATIC_ICON_SET.has(name))
const aiMotionNames = motionNames.filter((name) => name.startsWith('ai-'))

const kind = ref<FilterKind>('all')
const query = ref('')
const iconSize = ref<number>(24)

const kindOptions = [
  { value: 'all', label: '全部', count: staticNames.length + motionNames.length },
  { value: 'ai', label: 'AI 专属', count: aiStaticNames.length + aiMotionNames.length },
  { value: 'static', label: '静态图标', count: staticNames.length },
  { value: 'motion', label: '动效 SVG', count: motionNames.length },
] as const

const sizeOptions = [
  { value: 18, label: '18px' },
  { value: 24, label: '24px' },
  { value: 32, label: '32px' },
] as const

const normalizedQuery = computed(() => query.value.trim().toLowerCase())

const filteredMotion = computed(() => {
  if (kind.value === 'static') return []
  const source = kind.value === 'ai' ? aiMotionNames : motionNames
  const q = normalizedQuery.value
  return q ? source.filter((name) => name.includes(q)) : source
})

const filteredStatic = computed(() => {
  if (kind.value === 'motion') return []
  const source = kind.value === 'ai' ? aiStaticNames : staticNames
  const q = normalizedQuery.value
  return q ? source.filter((name) => name.includes(q)) : source
})

async function copyUsage(snippet: string) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(snippet)
    } catch {
      // Ignore clipboard failures
    }
  }
  toast.success(`已复制 ${snippet}`)
}
</script>

<template>
  <client-only>
    <div class="vp-raw icon-gallery">
      <div class="icon-gallery__toolbar">
        <v-segmented v-model="kind" :options="kindOptions" size="sm" />
        <div class="icon-gallery__search">
          <v-input
            v-model="query"
            size="sm"
            prefix-icon="search"
            clearable
            placeholder="搜索图标名称，例如 arrow、check、spark..."
          />
        </div>
        <v-segmented v-model="iconSize" :options="sizeOptions" size="sm" />
      </div>

      <template v-if="filteredMotion.length">
        <div class="icon-gallery__group-head">
          <span>内置动效 SVG</span>
          <v-badge tone="violet">{{ filteredMotion.length }}</v-badge>
        </div>
        <div class="icon-grid icon-gallery__group">
          <button
            v-for="name in filteredMotion"
            :key="name"
            type="button"
            class="icon-tile"
            :title="`点击复制 <v-motion-svg name=&quot;${name}&quot; />`"
            @click="copyUsage(`<v-motion-svg name=&quot;${name}&quot; />`)"
          >
            <v-motion-svg :name="name" :width="iconSize" :height="iconSize" />
            <span class="icon-tile__name">{{ name }}</span>
          </button>
        </div>
      </template>

      <template v-if="filteredStatic.length">
        <div class="icon-gallery__group-head">
          <span>内置静态图标</span>
          <v-badge tone="accent">{{ filteredStatic.length }}</v-badge>
        </div>
        <div class="icon-grid">
          <button
            v-for="name in filteredStatic"
            :key="name"
            type="button"
            class="icon-tile"
            :title="`点击复制 <v-icon name=&quot;${name}&quot; />`"
            @click="copyUsage(`<v-icon name=&quot;${name}&quot; />`)"
          >
            <v-icon :name="name" :size="iconSize" />
            <span class="icon-tile__name">{{ name }}</span>
          </button>
        </div>
      </template>

      <v-empty-state
        v-if="!filteredMotion.length && !filteredStatic.length"
        icon="search"
        title="没有匹配的图标"
        description="换一个关键词试试，例如 user、file、shield 或 brand"
      />
    </div>
  </client-only>
</template>

<style scoped>
.icon-gallery {
  margin: 16px 0 28px;
}

.icon-gallery__group-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 18px 0 10px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vk-text-primary);
}

.icon-gallery__group {
  margin-bottom: 18px;
}
</style>
