<script setup lang="ts">
import { ref } from 'vue'
import { VAiPrompts, VSegmented, type VAiPromptItem, useToast } from 'vork-ui'

const toast = useToast()
const layout = ref<'grid' | 'list' | 'wrap'>('grid')

const items: readonly VAiPromptItem[] = [
  {
    id: 'explain',
    label: '解释当前架构',
    description: '梳理 packages/ui 与 apps/ui-docs 的构建和导出关系',
    icon: 'book-open',
    badge: '常用',
  },
  {
    id: 'review',
    label: '审查 TypeScript 类型',
    description: '检查是否有遗漏的 Props 或 Emits 类型导出',
    icon: 'code-xml',
  },
  {
    id: 'optimize',
    label: '生成迁移检查清单',
    description: '按优先级列出上线前需要验证的端到端测试项',
    icon: 'list-checks',
  },
]

function onSelect(item: VAiPromptItem) {
  toast.info(`已选中提示词：${item.label}`)
}
</script>

<template>
  <div class="ai-prompts-demo">
    <v-segmented
      v-model="layout"
      size="sm"
      :options="[
        { label: '网格 (grid)', value: 'grid' },
        { label: '列表 (list)', value: 'list' },
        { label: '胶囊 (wrap)', value: 'wrap' },
      ]"
    />

    <v-ai-prompts title="推荐问题" :items="items" :layout="layout" @select="onSelect" />
  </div>
</template>

<style scoped>
.ai-prompts-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
</style>
