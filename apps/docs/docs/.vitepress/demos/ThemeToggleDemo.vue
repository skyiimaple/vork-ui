<script setup lang="ts">
import { VBadge, VButton, VThemeToggle, useTheme } from 'vork-ui'

const { theme, resolvedTheme, setTheme } = useTheme()
</script>

<template>
  <div class="theme-demo">
    <div class="theme-demo__row">
      <v-theme-toggle size="sm" />
      <v-theme-toggle size="md" show-label />
      <v-theme-toggle size="lg" show-label />
    </div>

    <div class="theme-demo__status">
      <span
        >当前偏好：<v-badge tone="info">{{ theme }}</v-badge></span
      >
      <span
        >实际解析主题：<v-badge tone="accent">{{ resolvedTheme }}</v-badge></span
      >
      <div class="theme-demo__actions">
        <v-button size="sm" variant="ghost" @click="setTheme('light')">设为 Light</v-button>
        <v-button size="sm" variant="ghost" @click="setTheme('dark')">设为 Dark</v-button>
        <v-button size="sm" variant="ghost" @click="setTheme('system')">跟随系统</v-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.theme-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.theme-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.theme-demo__status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--vk-text-secondary);
}

.theme-demo__actions {
  display: flex;
  gap: 4px;
}
</style>
