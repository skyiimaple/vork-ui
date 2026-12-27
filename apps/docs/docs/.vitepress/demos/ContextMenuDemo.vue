<script setup lang="ts">
import { ref } from 'vue'
import { VBadge, VButton, VContextMenu, type VContextMenuItem } from 'vork-ui'

const lastAction = ref('在下方卡片区域点击鼠标右键，或点击按钮以编程方式打开菜单')

const menuItems: VContextMenuItem[] = [
  { key: 'open', label: '打开文件', icon: 'file-text', shortcut: 'Enter' },
  { key: 'rename', label: '重命名', icon: 'pencil', shortcut: 'F2' },
  { key: 'copy-link', label: '复制链接', icon: 'link', shortcut: '⌘C' },
  { key: 'sep-1', separator: true },
  { key: 'archive', label: '归档（暂无权限）', icon: 'archive', disabled: true },
  { key: 'delete', label: '移至回收站', icon: 'trash-2', shortcut: '⌘⌫', danger: true },
]

function onSelect(key: string, item: VContextMenuItem) {
  lastAction.value = `触发菜单项：${item.label ?? key}（key: ${key}）`
}
</script>

<template>
  <div class="context-menu-demo">
    <v-context-menu :items="menuItems" @select="onSelect">
      <template #default="{ open, openAt }">
        <div class="context-menu-demo__zone" :class="{ 'is-open': open }">
          <p class="context-menu-demo__title">在此区域内右键点击</p>
          <p class="context-menu-demo__hint">
            支持视口边缘防溢出定位、快捷键提示、分隔线、禁用项与危险操作样式
          </p>
          <v-button
            size="sm"
            variant="outline"
            @click="(e: MouseEvent) => openAt(e.clientX, e.clientY)"
          >
            点击此处也可编程打开
          </v-button>
        </div>
      </template>
    </v-context-menu>

    <div class="context-menu-demo__status">
      <v-badge tone="info">{{ lastAction }}</v-badge>
    </div>
  </div>
</template>

<style scoped>
.context-menu-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.context-menu-demo__zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 150px;
  padding: 20px;
  border: 1px dashed var(--vork-border-strong);
  border-radius: var(--vork-radius-md);
  background: var(--vork-bg-subtle);
  text-align: center;
  user-select: none;
  transition:
    border-color 150ms ease,
    background-color 150ms ease;
}

.context-menu-demo__zone.is-open {
  border-color: var(--vork-accent);
}

.context-menu-demo__title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--vork-text);
}

.context-menu-demo__hint {
  margin: 0 0 4px;
  font-size: 12px;
  color: var(--vork-text-muted);
}

.context-menu-demo__status {
  display: flex;
  align-items: center;
}
</style>
