<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  VBadge,
  VButton,
  VDataTable,
  VSegmented,
  type RowKeyValue,
  type RowRecord,
  type SortOrder,
  type TableDensity,
  type VTableColumn,
  useToast,
} from 'vork-ui'

const toast = useToast()

const columns: readonly VTableColumn[] = [
  {
    key: 'name',
    label: '平台名称',
    sortable: true,
    width: '160px',
    fixed: 'left',
    hideable: false,
  },
  { key: 'protocol', label: '协议', width: '170px' },
  { key: 'region', label: '区域', width: '140px' },
  { key: 'rpm', label: 'RPM 限额', sortable: true, align: 'right', width: '110px' },
  { key: 'status', label: '状态', width: '120px' },
  { key: 'updatedAt', label: '更新时间', width: '160px' },
]

const rawRows: readonly RowRecord[] = [
  {
    id: 'ds',
    name: 'DeepSeek V4.1 Flash',
    protocol: 'openai_compatible',
    region: 'cn-shanghai',
    rpm: 120,
    status: 'active',
    updatedAt: '2026-12-26 14:20',
  },
  {
    id: 'claude',
    name: 'Claude Sonnet 5.6',
    protocol: 'anthropic',
    region: 'us-west-1',
    rpm: 60,
    status: 'active',
    updatedAt: '2026-12-25 18:05',
  },
  {
    id: 'gemini',
    name: 'Gemini 4 Neon',
    protocol: 'gemini',
    region: 'ap-southeast-1',
    rpm: 90,
    status: 'warning',
    updatedAt: '2026-12-24 09:42',
  },
]

const density = ref<TableDensity>('default')
const densityOptions = [
  { label: '紧凑', value: 'compact' },
  { label: '默认', value: 'default' },
  { label: '宽松', value: 'comfortable' },
] as const

const tableRef = ref<InstanceType<typeof VDataTable> | null>(null)
const virtualMode = ref(false)
const loading = ref(false)
const empty = ref(false)
const selectedKeys = ref<RowKeyValue[]>(['ds'])
const sortKey = ref('rpm')
const sortOrder = ref<SortOrder>('desc')

const bigRows: readonly RowRecord[] = Array.from({ length: 5000 }, (_, i) => {
  const protocols = ['openai_compatible', 'anthropic', 'gemini']
  const regions = ['cn-shanghai', 'cn-beijing', 'ap-southeast-1', 'us-west-1']
  const statuses = ['active', 'warning']
  return {
    id: `row-${i + 1}`,
    name: `模型节点 #${i + 1}`,
    protocol: protocols[i % protocols.length]!,
    region: regions[i % regions.length]!,
    rpm: 30 + ((i * 17) % 270),
    status: statuses[i % 5 === 0 ? 1 : 0]!,
    updatedAt: `2026-12-${String((i % 26) + 1).padStart(2, '0')} 10:${String(i % 60).padStart(2, '0')}`,
  }
})

const displayRows = computed(() => {
  if (empty.value) return []
  const copy = virtualMode.value ? [...bigRows] : [...rawRows]
  if (!sortKey.value || !sortOrder.value) return copy
  copy.sort((a, b) => {
    const va = a[sortKey.value]
    const vb = b[sortKey.value]
    const factor = sortOrder.value === 'asc' ? 1 : -1
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * factor
    return String(va ?? '').localeCompare(String(vb ?? '')) * factor
  })
  return copy
})
</script>

<template>
  <div class="table-demo">
    <div class="table-demo__toolbar">
      <div class="table-demo__flags">
        <v-segmented v-model="density" size="sm" :options="densityOptions" />
        <v-button size="sm" variant="outline" @click="virtualMode = !virtualMode">
          {{ virtualMode ? '切回 3 条数据' : '虚拟滚动 (5,000 条)' }}
        </v-button>
        <v-button
          v-if="virtualMode"
          size="sm"
          variant="outline"
          @click="tableRef?.scrollToIndex(2499, { align: 'center' })"
        >
          跳至第 2500 行
        </v-button>
        <v-button size="sm" variant="outline" @click="loading = !loading">
          {{ loading ? '关闭加载态' : '模拟加载态' }}
        </v-button>
        <v-button size="sm" variant="outline" @click="empty = !empty">
          {{ empty ? '恢复数据' : '模拟空数据' }}
        </v-button>
      </div>
      <span class="table-demo__selected">已选 {{ selectedKeys.length }} 项</span>
    </div>

    <v-data-table
      ref="tableRef"
      v-model:selected-keys="selectedKeys"
      v-model:sort-key="sortKey"
      v-model:sort-order="sortOrder"
      :columns="columns"
      :rows="displayRows"
      :density="density"
      :virtual="virtualMode"
      :max-height="virtualMode ? '360px' : undefined"
      scroll-x="960px"
      fixed-actions
      :loading="loading"
      column-settings
      storage-key="vork-ui-docs-demo-table"
      selectable
      empty-text="暂无 AI 平台配置"
    >
      <template #cell-protocol="{ value }">
        <code>{{ value }}</code>
      </template>
      <template #cell-status="{ value }">
        <v-badge :tone="value === 'active' ? 'success' : 'warning'" dot>
          {{ value === 'active' ? '正常' : '限流预警' }}
        </v-badge>
      </template>
      <template #actions="{ row }">
        <v-button size="sm" variant="ghost" @click="toast.info(`测试连通性：${row.name}`)">
          测试
        </v-button>
      </template>
      <template #footer>
        <span>共 {{ displayRows.length }} 条平台配置 · 已选 {{ selectedKeys.length }} 项</span>
        <span>列显隐与顺序已持久化至 localStorage</span>
      </template>
    </v-data-table>
  </div>
</template>

<style scoped>
.table-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.table-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.table-demo__flags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.table-demo__selected {
  font-size: 12px;
  color: var(--vk-text-secondary);
}
</style>
