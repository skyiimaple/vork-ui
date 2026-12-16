<script setup lang="ts">
import { ref } from 'vue'
import {
  VAppShell,
  VBadge,
  VButton,
  VIcon,
  VSegmented,
  VSidebar,
  VTopbar,
  type CollapseMode,
} from 'vork-ui'

const collapseMode = ref<CollapseMode>('hidden')
const collapsed = ref(false)
const activeNav = ref('dashboard')

const modeOptions = [
  { label: 'hidden (完全隐藏 0px)', value: 'hidden' },
  { label: 'rail (图标轨 64px)', value: 'rail' },
] as const

const navItems = [
  { id: 'dashboard', label: '概览面板', icon: 'layout-dashboard' },
  { id: 'articles', label: '文章管理', icon: 'newspaper' },
  { id: 'ai', label: 'AI 网关', icon: 'sparkles' },
  { id: 'settings', label: '系统设置', icon: 'settings' },
]
</script>

<template>
  <div class="shell-demo">
    <div class="shell-demo__toolbar">
      <v-segmented v-model="collapseMode" :options="modeOptions" size="sm" />
      <v-button size="sm" variant="outline" icon="panel-left" @click="collapsed = !collapsed">
        {{ collapsed ? '展开侧栏' : '收起侧栏' }}
      </v-button>
    </div>

    <div class="shell-demo__frame">
      <v-app-shell
        v-model:collapsed="collapsed"
        :collapse-mode="collapseMode"
        :sidebar-width="210"
        :rail-width="60"
        :topbar-height="50"
        :enable-shortcut="false"
      >
        <template #sidebar="{ collapsed: isCollapsed }">
          <v-sidebar :collapsed="isCollapsed">
            <template #brand>
              <div
                class="shell-demo__brand"
                :class="{ 'shell-demo__brand--rail': isCollapsed && collapseMode === 'rail' }"
              >
                <v-icon name="brand-vork" :size="22" />
                <span v-if="!isCollapsed" class="shell-demo__brand-text">Vork Studio</span>
              </div>
            </template>

            <div class="shell-demo__nav">
              <button
                v-for="item in navItems"
                :key="item.id"
                type="button"
                class="shell-demo__nav-item"
                :class="{
                  'shell-demo__nav-item--active': activeNav === item.id,
                  'shell-demo__nav-item--rail': isCollapsed,
                }"
                @click="activeNav = item.id"
              >
                <v-icon :name="item.icon" :size="16" />
                <span v-if="!isCollapsed">{{ item.label }}</span>
              </button>
            </div>

            <template #footer>
              <div class="shell-demo__footer">
                <v-badge tone="accent" dot>{{ isCollapsed ? 'v1' : 'vork-ui 0.1' }}</v-badge>
              </div>
            </template>
          </v-sidebar>
        </template>

        <template #topbar>
          <v-topbar>
            <template #left>
              <span class="shell-demo__crumb">
                {{ navItems.find((item) => item.id === activeNav)?.label }}
              </span>
            </template>
            <template #right>
              <v-badge tone="success" dot pulse>运行正常</v-badge>
            </template>
          </v-topbar>
        </template>

        <div class="shell-demo__canvas">
          <div class="shell-demo__card">
            <div class="shell-demo__card-title">十字交点折叠演示</div>
            <p class="shell-demo__card-desc">
              点击左上角 50px 顶栏线与侧栏分隔线交点处的圆形按钮，体验
              <code>{{ collapseMode }}</code> 模式下的平滑过渡。
            </p>
          </div>
        </div>
      </v-app-shell>
    </div>
  </div>
</template>

<style scoped>
.shell-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.shell-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.shell-demo__frame {
  height: 380px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-md);
  overflow: hidden;
}

.shell-demo__brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 14px;
  color: var(--vk-text-primary);
}

.shell-demo__brand--rail {
  flex: 1;
  justify-content: center;
}

.shell-demo__brand-text {
  white-space: nowrap;
}

.shell-demo__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 0;
}

.shell-demo__nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border: none;
  border-radius: var(--vk-radius-md);
  background: transparent;
  color: var(--vk-text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.shell-demo__nav-item:hover {
  background: var(--vk-bg-hover);
  color: var(--vk-text-primary);
}

.shell-demo__nav-item--active {
  background: var(--vk-accent-soft);
  color: var(--vk-accent);
}

.shell-demo__nav-item--rail {
  justify-content: center;
  padding: 8px;
}

.shell-demo__footer {
  display: flex;
  justify-content: center;
}

.shell-demo__crumb {
  font-size: 13px;
  font-weight: 600;
  color: var(--vk-text-primary);
}

.shell-demo__canvas {
  padding: 20px;
}

.shell-demo__card {
  padding: 18px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-lg);
  background: var(--vk-bg-surface);
}

.shell-demo__card-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--vk-text-primary);
}

.shell-demo__card-desc {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--vk-text-secondary);
}
</style>
