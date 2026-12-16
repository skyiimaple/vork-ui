<script setup lang="ts">
import { ref } from 'vue'
import { VCard, VSegmented, VTabs, type SegmentedValue, type TabValue } from 'vork-ui'

const range = ref<SegmentedValue>('7d')
const activeTab = ref<TabValue>('overview')
const pillTab = ref<TabValue>('code')

const rangeOptions = [
  { label: '近 7 天', value: '7d', count: 24 },
  { label: '近 30 天', value: '30d', count: 96 },
  { label: '全部', value: 'all', icon: 'calendar' },
  { label: '自定义', value: 'custom', disabled: true },
] as const

const tabItems = [
  { label: '概览', value: 'overview', icon: 'layout-dashboard' },
  { label: '调用日志', value: 'logs', icon: 'scroll-text', badge: 12 },
  { label: '配额策略', value: 'quota', icon: 'gauge' },
  { label: '已归档', value: 'archived', disabled: true },
] as const

const pillItems = [
  { label: '代码片段', value: 'code', icon: 'code-xml' },
  { label: '预览效果', value: 'preview', icon: 'eye' },
] as const
</script>

<template>
  <div class="tabs-demo">
    <div>
      <div class="tabs-demo__label">VSegmented 分段控制器</div>
      <v-segmented v-model="range" :options="rangeOptions" />
    </div>

    <div>
      <div class="tabs-demo__label">VTabs 线条风格 (variant="line")</div>
      <v-tabs v-model="activeTab" :items="tabItems" variant="line">
        <v-card padding="sm">
          当前激活标签：<strong>{{ activeTab }}</strong>
        </v-card>
      </v-tabs>
    </div>

    <div>
      <div class="tabs-demo__label">VTabs 胶囊风格 (variant="pill")</div>
      <v-tabs v-model="pillTab" :items="pillItems" variant="pill">
        <v-card padding="sm">
          胶囊模式激活项：<strong>{{ pillTab }}</strong>
        </v-card>
      </v-tabs>
    </div>
  </div>
</template>

<style scoped>
.tabs-demo {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.tabs-demo__label {
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vk-text-secondary);
}
</style>
