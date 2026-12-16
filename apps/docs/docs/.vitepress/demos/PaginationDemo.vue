<script setup lang="ts">
import { computed, ref } from 'vue'
import { VBadge, VPagination } from 'vork-ui'

const pageIndex = ref(1)
const pageSize = ref(20)
const total = 156

const rangeText = computed(() => {
  const start = (pageIndex.value - 1) * pageSize.value + 1
  const end = Math.min(total, pageIndex.value * pageSize.value)
  return `第 ${start}–${end} 条 / 共 ${total} 条`
})
</script>

<template>
  <div class="page-demo">
    <div class="page-demo__meta">
      <v-badge tone="accent">{{ rangeText }}</v-badge>
      <span class="page-demo__hint">pageIndex={{ pageIndex }} · pageSize={{ pageSize }}</span>
    </div>
    <v-pagination v-model:page-index="pageIndex" v-model:page-size="pageSize" :total="total" />
  </div>
</template>

<style scoped>
.page-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.page-demo__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.page-demo__hint {
  font-family: var(--vk-font-mono);
  font-size: 12px;
  color: var(--vk-text-secondary);
}
</style>
