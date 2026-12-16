<script setup lang="ts">
import { ref } from 'vue'
import { VAiSources, VSegmented, type VAiSourceItem, useToast } from 'vork-ui'

const toast = useToast()
const layout = ref<'pills' | 'cards'>('cards')

const items: readonly VAiSourceItem[] = [
  {
    id: 's1',
    title: 'VAppShell 十字交点布局规范',
    domain: 'vork-ui / layout',
    snippet: '在 54px 顶栏线与侧栏分隔线交点处放置 24px 交互式圆形切换按钮。',
    score: 0.96,
  },
  {
    id: 's2',
    title: 'Warm Studio × Obsidian 色彩令牌',
    domain: 'vork-ui / tokens',
    snippet: '通过 --vk-bg-canvas、--vk-bg-surface 与 --vk-accent 构建统一明暗主题。',
    score: 0.91,
  },
  {
    id: 's3',
    title: 'Vork Monorepo 工程手册',
    url: 'https://github.com/skyiimaple/vork',
    domain: 'github.com',
    snippet: '包含 Vue 3 前端、NestJS 后台、CLI 与共享工具核心。',
    score: 0.84,
  },
]
</script>

<template>
  <div class="ai-src-demo">
    <v-segmented
      v-model="layout"
      size="sm"
      :options="[
        { label: '卡片布局 (cards)', value: 'cards' },
        { label: '胶囊布局 (pills)', value: 'pills' },
      ]"
    />

    <v-ai-sources
      :items="items"
      :layout="layout"
      @select="(item) => toast.info(`打开引用：${item.title}`)"
    />
  </div>
</template>

<style scoped>
.ai-src-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
</style>
