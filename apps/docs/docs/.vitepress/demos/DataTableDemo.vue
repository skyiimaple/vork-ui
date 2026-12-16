<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  VBadge,
  VButton,
  VDataTable,
  type RowKeyValue,
  type RowRecord,
  type SortOrder,
  type VTableColumn,
  useToast,
} from 'vork-ui'

const toast = useToast()

const columns: readonly VTableColumn[] = [
  { key: 'name', label: '平台名称', sortable: true },
  { key: 'protocol', label: '协议', width: '160px' },
  { key: 'rpm', label: 'RPM 限额', sortable: true, align: 'right', width: '120px' },
  { key: 'status', label: '状态', width: '110px' },
]

const rawRows: readonly RowRecord[] = [
  { id: 'ds', name: 'DeepSeek V3', protocol: 'openai_compatible', rpm: 120, status: 'active' },
  { id: 'claude', name: 'Claude Sonnet', protocol: 'anthropic', rpm: 60, status: 'active' },
  { id: 'gemini', name: 'Gemini 2.5 Pro', protocol: 'gemini', rpm: 90, status: 'warning' },
]

const loading = ref(false)
const empty = ref(false)
const selectedKeys = ref<RowKeyValue[]>(['ds'])
const sortKey = ref('rpm')
const sortOrder = ref<SortOrder>('desc')

const displayRows = computed(() => {
  if (empty.value) return []
  const copy = [...rawRows]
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
      v-model:selected-keys="selectedKeys"
      v-model:sort-key="sortKey"
      v-model:sort-order="sortOrder"
      :columns="columns"
      :rows="displayRows"
      :loading="loading"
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
  gap: 8px;
}

.table-demo__selected {
  font-size: 12px;
  color: var(--vk-text-secondary);
}
</style>
