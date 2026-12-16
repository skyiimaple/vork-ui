<script setup lang="ts">
import { ref } from 'vue'
import { VAiConversations, type VAiConversationItem, useToast } from 'vork-ui'

const toast = useToast()
const activeId = ref<string | null>('c1')

const items = ref<VAiConversationItem[]>([
  {
    id: 'c1',
    title: 'vork-ui 组件设计讨论',
    preview: '新增 10 个 AI 组件',
    group: '今天',
    pinned: true,
  },
  { id: 'c2', title: 'AI 网关多账号限流', preview: 'RPM 与每日 Token 预警', group: '今天' },
  { id: 'c3', title: '博客 SVG 动图资产消毒', preview: 'ID 与 keyframes 隔离', group: '近 7 天' },
])

function createItem() {
  const id = `c-${Date.now()}`
  items.value.unshift({
    id,
    title: `新建会话 ${items.value.length + 1}`,
    preview: '刚刚创建',
    group: '今天',
  })
  activeId.value = id
  toast.success('已创建新会话')
}

function togglePin(item: VAiConversationItem) {
  item.pinned = !item.pinned
}

function deleteItem(item: VAiConversationItem) {
  items.value = items.value.filter((entry) => entry.id !== item.id)
  if (activeId.value === item.id) activeId.value = items.value[0]?.id ?? null
  toast.info(`已删除「${item.title}」`)
}
</script>

<template>
  <div class="ai-conv-demo">
    <v-ai-conversations
      v-model:active-id="activeId"
      :items="items"
      pinnable
      @create="createItem"
      @pin="togglePin"
      @delete="deleteItem"
    />
  </div>
</template>

<style scoped>
.ai-conv-demo {
  max-width: 300px;
  padding: 12px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-md);
  background: var(--vk-bg-rail);
}
</style>
