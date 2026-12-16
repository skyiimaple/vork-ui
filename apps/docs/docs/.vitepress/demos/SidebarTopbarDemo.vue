<script setup lang="ts">
import { ref } from 'vue'
import { VBadge, VButton, VIcon, VIconButton, VSidebar, VTopbar } from 'vork-ui'

const sidebarCollapsed = ref(false)
const progress = ref(65)
</script>

<template>
  <div class="st-demo">
    <div class="st-demo__controls">
      <v-button size="sm" variant="outline" @click="sidebarCollapsed = !sidebarCollapsed">
        切换 Sidebar 状态：{{ sidebarCollapsed ? '收起' : '展开' }}
      </v-button>
      <div class="st-demo__progress-btns">
        <v-button size="sm" variant="ghost" @click="progress = 20">20%</v-button>
        <v-button size="sm" variant="ghost" @click="progress = 65">65%</v-button>
        <v-button size="sm" variant="ghost" @click="progress = 100">100%</v-button>
      </div>
    </div>

    <div class="st-demo__grid">
      <div class="st-demo__sidebar-box" :style="{ width: sidebarCollapsed ? '64px' : '216px' }">
        <v-sidebar :collapsed="sidebarCollapsed">
          <template #brand>
            <div class="st-demo__brand" :class="{ 'st-demo__brand--collapsed': sidebarCollapsed }">
              <v-icon name="brand-vork" :size="20" />
              <span v-if="!sidebarCollapsed">Console</span>
            </div>
          </template>
          <div class="st-demo__links" :class="{ 'st-demo__links--collapsed': sidebarCollapsed }">
            <div class="st-demo__link st-demo__link--active">
              <v-icon name="house" :size="16" />
              <span v-if="!sidebarCollapsed">首页</span>
            </div>
            <div class="st-demo__link">
              <v-icon name="database" :size="16" />
              <span v-if="!sidebarCollapsed">资产库</span>
            </div>
          </div>
          <template #footer>
            <span class="st-demo__foot" :class="{ 'st-demo__foot--collapsed': sidebarCollapsed }">
              {{ sidebarCollapsed ? 'v1' : 'Workspace · Pro' }}
            </span>
          </template>
        </v-sidebar>
      </div>

      <div class="st-demo__topbar-box">
        <v-topbar :progress="progress">
          <template #left>
            <span class="st-demo__title">文章阅读顶栏</span>
          </template>
          <template #center>
            <v-badge tone="accent">进度 {{ progress }}%</v-badge>
          </template>
          <template #right>
            <v-icon-button icon="search" label="搜索" size="sm" />
            <v-icon-button icon="settings" label="设置" size="sm" />
          </template>
        </v-topbar>
        <div class="st-demo__topbar-hint">
          <code>VTopbar</code> 支持 <code>#left</code> / <code>#center</code> /
          <code>#right</code> 插槽，并内置底部阅读进度条（<code>progress</code> 属性）。
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.st-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.st-demo__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.st-demo__progress-btns {
  display: flex;
  gap: 4px;
}

.st-demo__grid {
  display: flex;
  gap: 16px;
  align-items: stretch;
  flex-wrap: wrap;
}

.st-demo__sidebar-box {
  height: 220px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-md);
  background: var(--vk-bg-rail);
  overflow: hidden;
  transition: width 0.2s ease;
}

.st-demo__brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
}

.st-demo__brand--collapsed {
  flex: 1;
  justify-content: center;
}

.st-demo__links {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.st-demo__links--collapsed .st-demo__link {
  justify-content: center;
  padding: 7px;
}

.st-demo__link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: var(--vk-radius-md);
  font-size: 13px;
  color: var(--vk-text-secondary);
}

.st-demo__link--active {
  background: var(--vk-accent-soft);
  color: var(--vk-accent);
}

.st-demo__foot {
  font-size: 11px;
  color: var(--vk-text-muted);
}

.st-demo__foot--collapsed {
  display: block;
  text-align: center;
}

.st-demo__topbar-box {
  flex: 1 1 300px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-md);
  background: var(--vk-bg-surface);
  overflow: hidden;
}

.st-demo__title {
  font-size: 13px;
  font-weight: 600;
}

.st-demo__topbar-hint {
  padding: 20px 16px;
  font-size: 13px;
  color: var(--vk-text-secondary);
  line-height: 1.6;
}
</style>
