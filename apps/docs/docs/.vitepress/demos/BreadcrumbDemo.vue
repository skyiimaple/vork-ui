<script setup lang="ts">
import { ref } from 'vue'
import { VBadge, VBreadcrumb, VSegmented, type VBreadcrumbItem } from 'vork-ui'

const lastClicked = ref('点击任意非当前层级查看 select 事件')
const maxItems = ref<number>(0)
const containerWidth = ref<string>('100%')

const collapseOptions = [
  { label: '完整展开', value: 0 },
  { label: '最多 3 项', value: 3 },
  { label: '最多 4 项', value: 4 },
]

const widthOptions = [
  { label: '自适应 100%', value: '100%' },
  { label: '窄容器 220px', value: '220px' },
  { label: '极窄 120px', value: '120px' },
]

const basicItems: VBreadcrumbItem[] = [
  { key: 'ws', label: 'Alice 的协作空间', icon: 'layers', disabled: true },
  { key: 'space', label: '产品研发空间', icon: 'folder' },
  { key: 'doc', label: '欢迎使用 Vork Space', icon: 'file-text' },
]

const deepItems: VBreadcrumbItem[] = [
  { key: 'root', label: '空间首页', icon: 'layers' },
  { key: 'org', label: '研发中心' },
  { key: 'repo', label: 'vork-ui', disabled: true },
  { key: 'packages', label: 'packages' },
  { key: 'ui', label: 'ui' },
  { key: 'breadcrumb', label: 'VBreadcrumb.vue' },
]

function handleSelect(item: VBreadcrumbItem, index: number) {
  lastClicked.value = `跳转到「${item.label}」(key: ${item.key}, index: ${index})`
}
</script>

<template>
  <div class="breadcrumb-demo">
    <div class="breadcrumb-demo__section">
      <div class="breadcrumb-demo__header">
        <span class="breadcrumb-demo__label">宽度不足时自动收缩为图标菜单</span>
        <v-segmented v-model="containerWidth" :options="widthOptions" size="sm" />
      </div>
      <div class="breadcrumb-demo__box" :style="{ width: containerWidth }">
        <v-breadcrumb :items="basicItems" @select="handleSelect" />
      </div>
    </div>

    <div class="breadcrumb-demo__section">
      <div class="breadcrumb-demo__header">
        <span class="breadcrumb-demo__label">深层路径折叠与禁用项</span>
        <v-segmented v-model="maxItems" :options="collapseOptions" size="sm" />
      </div>
      <v-breadcrumb :items="deepItems" :max-items="maxItems" @select="handleSelect" />
    </div>

    <div class="breadcrumb-demo__footer">
      <v-badge tone="info">{{ lastClicked }}</v-badge>
    </div>
  </div>
</template>

<style scoped>
.breadcrumb-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.breadcrumb-demo__section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.breadcrumb-demo__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.breadcrumb-demo__box {
  max-width: 100%;
  padding: 6px 10px;
  border: 1px dashed var(--vk-border-strong);
  border-radius: var(--vk-radius-md);
  background: var(--vk-bg-elevated);
  transition: width 0.18s ease;
}

.breadcrumb-demo__label {
  font-size: 12px;
  font-weight: 500;
  color: var(--vk-text-muted);
}

.breadcrumb-demo__footer {
  display: flex;
  align-items: center;
}
</style>
