<script setup lang="ts">
import { ref } from 'vue'
import { VBadge, VFilterPills, type FilterValue } from 'vork-ui'

const category = ref<FilterValue>('all')
const tags = ref<FilterValue[]>(['vue', 'svg'])

const categories = [
  { label: '全部工具', value: 'all', count: 92 },
  { label: '编码转换', value: 'codec', count: 18 },
  { label: '加密签名', value: 'crypto', count: 14 },
  { label: '网络诊断', value: 'network', count: 11 },
  { label: '实验室 (禁用)', value: 'lab', disabled: true },
] as const

const tagOptions = [
  { label: 'Vue 3', value: 'vue' },
  { label: 'TypeScript', value: 'ts' },
  { label: 'SVG Motion', value: 'svg' },
  { label: 'Zero Deps', value: 'zero' },
] as const
</script>

<template>
  <div class="pills-demo">
    <div>
      <div class="pills-demo__head">
        <span>单选筛选</span>
        <v-badge tone="accent">{{ category }}</v-badge>
      </div>
      <v-filter-pills v-model="category" :options="categories" />
    </div>

    <div>
      <div class="pills-demo__head">
        <span>多选筛选 (multiple)</span>
        <v-badge tone="info">{{ tags.join(', ') || '未选择' }}</v-badge>
      </div>
      <v-filter-pills v-model="tags" :options="tagOptions" multiple />
    </div>
  </div>
</template>

<style scoped>
.pills-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pills-demo__head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vk-text-secondary);
}
</style>
