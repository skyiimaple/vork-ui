<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VCommandPalette, type VCommandItem, useToast } from 'vork-ui'

const toast = useToast()
const open = ref(false)

const items: readonly VCommandItem[] = [
  {
    id: 'new-post',
    label: '新建技术文章',
    group: '快捷操作',
    description: '打开 Markdown 编辑器并创建草稿',
    icon: 'notebook-pen',
    shortcut: 'N',
    keywords: ['article', 'post', 'write'],
  },
  {
    id: 'ai-playground',
    label: '打开 AI Playground',
    group: 'AI 网关',
    description: '实时调试 OpenAI / Anthropic / Gemini 上游',
    icon: 'sparkles',
    shortcut: 'G P',
    keywords: ['ai', 'llm', 'gateway'],
  },
  {
    id: 'toggle-theme',
    label: '切换 Warm Studio / Obsidian 主题',
    group: '外观',
    icon: 'palette',
    shortcut: 'T',
    keywords: ['theme', 'dark', 'light'],
  },
  {
    id: 'svg-assets',
    label: '浏览 SVG 动图资产库',
    group: '媒体',
    icon: 'zap',
    keywords: ['svg', 'motion', 'icon'],
  },
]

function handleSelect(item: VCommandItem) {
  toast.success(`执行命令：${item.label}`)
}
</script>

<template>
  <div>
    <v-button variant="primary" icon="search" @click="open = true">
      打开命令面板 (demo 已禁用全局 ⌘K 以免与文档搜索冲突)
    </v-button>

    <v-command-palette
      v-model:open="open"
      :items="items"
      :enable-shortcut="false"
      placeholder="输入命令名称、分组或英文关键词…"
      @select="handleSelect"
    />
  </div>
</template>
