<script setup lang="ts">
import { computed, ref } from 'vue'
import { VBadge, VButton, VSegmented, VVirtualList } from 'vork-ui'

interface DemoRow {
  id: number
  title: string
  detail: string
  level: 'info' | 'warning' | 'success'
}

const mode = ref<'fixed' | 'dynamic'>('fixed')
const listRef = ref<InstanceType<typeof VVirtualList> | null>(null)

const modeOptions = [
  { label: '定高模式', value: 'fixed' },
  { label: '动态行高', value: 'dynamic' },
] as const

const items = computed<DemoRow[]>(() =>
  Array.from({ length: 10000 }, (_, i) => {
    const id = i + 1
    const isLong = mode.value === 'dynamic' && id % 3 === 0
    return {
      id,
      title: `日志条目 #${id}`,
      detail: isLong
        ? `请求链路追踪已记录（第 ${id} 条）：上游网关耗时 124ms，模型推理耗时 682ms，总 Token 消耗 1,248，缓存命中率 72%。`
        : `常规调用成功（第 ${id} 条）`,
      level: id % 7 === 0 ? 'warning' : id % 5 === 0 ? 'success' : 'info',
    }
  }),
)

function jumpTo(index: number, align: 'start' | 'center' | 'end' = 'start') {
  listRef.value?.scrollToIndex(index, { align })
}
</script>

<template>
  <div class="vl-demo">
    <div class="vl-demo__toolbar">
      <v-segmented v-model="mode" size="sm" :options="modeOptions" />
      <div class="vl-demo__actions">
        <v-button size="sm" variant="outline" @click="jumpTo(0)">顶部</v-button>
        <v-button size="sm" variant="outline" @click="jumpTo(4999, 'center')">第 5000 条</v-button>
        <v-button size="sm" variant="outline" @click="jumpTo(9999, 'end')">底部</v-button>
      </div>
    </div>

    <v-virtual-list
      ref="listRef"
      :items="items"
      height="320px"
      :item-height="mode === 'dynamic' ? 56 : 48"
      :dynamic="mode === 'dynamic'"
    >
      <template #default="{ item }">
        <div
          class="vl-demo__row"
          :class="{ 'vl-demo__row--dynamic': mode === 'dynamic' }"
        >
          <div class="vl-demo__head">
            <span class="vl-demo__title">{{ (item as DemoRow).title }}</span>
            <v-badge :tone="(item as DemoRow).level" dot>
              {{ (item as DemoRow).level }}
            </v-badge>
          </div>
          <div class="vl-demo__detail">{{ (item as DemoRow).detail }}</div>
        </div>
      </template>
    </v-virtual-list>
  </div>
</template>

<style scoped>
.vl-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.vl-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.vl-demo__actions {
  display: flex;
  gap: 6px;
}

.vl-demo__row {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  padding: 0 14px;
  border-bottom: 1px solid var(--vk-border-subtle);
  box-sizing: border-box;
}

.vl-demo__row--dynamic {
  height: auto;
  padding: 10px 14px;
}

.vl-demo__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.vl-demo__title {
  font-size: 13px;
  font-weight: 600;
  color: var(--vk-text-primary);
  font-variant-numeric: tabular-nums;
}

.vl-demo__detail {
  margin-top: 2px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--vk-text-secondary);
}
</style>
