<script setup lang="ts">
import { ref } from 'vue'
import { VBadge, VTree, type TreeNodeId, type VTreeNode } from 'vork-ui'

const selectedId = ref<TreeNodeId | null>('tokens')

const nodes: readonly VTreeNode[] = [
  {
    id: 'packages',
    label: 'packages/ui',
    icon: 'package',
    children: [
      {
        id: 'layout',
        label: 'src/layout',
        icon: 'layout-dashboard',
        children: [
          { id: 'app-shell', label: 'VAppShell.vue', icon: 'panel-left' },
          { id: 'sidebar', label: 'VSidebar.vue', icon: 'rows-3' },
        ],
      },
      {
        id: 'icons',
        label: 'src/icons',
        icon: 'sparkles',
        children: [
          { id: 'v-icon', label: 'VIcon.vue', icon: 'palette' },
          { id: 'v-motion', label: 'VMotionSvg.vue', icon: 'zap' },
        ],
      },
      { id: 'tokens', label: 'src/tokens/theme.css', icon: 'file-code-2' },
      { id: 'locked', label: '内部草稿（禁用节点）', icon: 'lock', disabled: true },
    ],
  },
]
</script>

<template>
  <div class="tree-demo">
    <div class="tree-demo__head">
      <span>当前选中节点：</span>
      <v-badge tone="accent">{{ selectedId ?? '未选择' }}</v-badge>
    </div>
    <div class="tree-demo__box">
      <v-tree v-model:selected-id="selectedId" :nodes="nodes" default-expand-all />
    </div>
  </div>
</template>

<style scoped>
.tree-demo {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tree-demo__head {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--vk-text-secondary);
}

.tree-demo__box {
  padding: 10px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-md);
  background: var(--vk-bg-surface);
}
</style>
