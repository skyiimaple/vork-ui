<script setup lang="ts">
import { computed } from 'vue'
import VIcon from '../icons/VIcon.vue'
import VCheckbox from './VCheckbox.vue'
import VEmptyState from './VEmptyState.vue'
import VSkeleton from './VSkeleton.vue'

export interface VTableColumn {
  key: string
  label: string
  sortable?: boolean
  width?: string
  align?: 'left' | 'center' | 'right'
}

export type SortOrder = 'asc' | 'desc'
export type RowRecord = Record<string, unknown>
export type RowKeyValue = string | number

export interface VDataTableProps {
  columns: readonly VTableColumn[]
  rows: readonly RowRecord[]
  rowKey?: string | ((row: RowRecord, index: number) => RowKeyValue)
  loading?: boolean
  selectable?: boolean
  selectedKeys?: readonly RowKeyValue[]
  sortKey?: string
  sortOrder?: SortOrder
  emptyText?: string
}

const props = withDefaults(defineProps<VDataTableProps>(), {
  rowKey: 'id',
  loading: false,
  selectable: false,
  selectedKeys: () => [],
  emptyText: '暂无数据',
})

const emit = defineEmits<{
  'update:selectedKeys': [keys: RowKeyValue[]]
  'update:sortKey': [key: string]
  'update:sortOrder': [order: SortOrder]
  sort: [payload: { key: string; order: SortOrder }]
}>()

function resolveRowKey(row: RowRecord, index: number): RowKeyValue {
  if (typeof props.rowKey === 'function') return props.rowKey(row, index)
  const val = row[props.rowKey]
  if (typeof val === 'string' || typeof val === 'number') return val
  return index
}

const rowKeys = computed(() => props.rows.map((row, idx) => resolveRowKey(row, idx)))

const allSelected = computed(
  () => rowKeys.value.length > 0 && rowKeys.value.every((key) => props.selectedKeys.includes(key)),
)

const someSelected = computed(
  () => !allSelected.value && rowKeys.value.some((key) => props.selectedKeys.includes(key)),
)

function toggleAll(checked: boolean) {
  emit('update:selectedKeys', checked ? [...rowKeys.value] : [])
}

function toggleRow(key: RowKeyValue, checked: boolean) {
  const next = new Set(props.selectedKeys)
  if (checked) next.add(key)
  else next.delete(key)
  emit('update:selectedKeys', Array.from(next))
}

function handleSort(column: VTableColumn) {
  if (!column.sortable) return
  const nextOrder: SortOrder =
    props.sortKey === column.key && props.sortOrder === 'asc' ? 'desc' : 'asc'
  emit('update:sortKey', column.key)
  emit('update:sortOrder', nextOrder)
  emit('sort', { key: column.key, order: nextOrder })
}
</script>

<template>
  <div class="vk-table-wrap">
    <table class="vk-table">
      <thead>
        <tr>
          <th v-if="selectable" style="width: 40px">
            <v-checkbox
              :model-value="allSelected"
              :indeterminate="someSelected"
              @update:model-value="toggleAll"
            />
          </th>
          <th
            v-for="col in columns"
            :key="col.key"
            :style="{ width: col.width, textAlign: col.align ?? 'left' }"
          >
            <button
              v-if="col.sortable"
              type="button"
              class="vk-table__sort"
              @click="handleSort(col)"
            >
              <span>{{ col.label }}</span>
              <v-icon
                :name="
                  sortKey === col.key
                    ? sortOrder === 'asc'
                      ? 'arrow-up'
                      : 'arrow-down'
                    : 'arrow-up-down'
                "
                :size="13"
              />
            </button>
            <span v-else>{{ col.label }}</span>
          </th>
          <th v-if="$slots.actions" style="text-align: right">操作</th>
        </tr>
      </thead>
      <tbody v-if="loading">
        <tr v-for="n in 4" :key="n">
          <td :colspan="columns.length + (selectable ? 1 : 0) + ($slots.actions ? 1 : 0)">
            <v-skeleton variant="text" :lines="1" />
          </td>
        </tr>
      </tbody>
      <tbody v-else-if="rows.length">
        <tr v-for="(row, rowIndex) in rows" :key="String(resolveRowKey(row, rowIndex))">
          <td v-if="selectable">
            <v-checkbox
              :model-value="selectedKeys.includes(resolveRowKey(row, rowIndex))"
              @update:model-value="(val) => toggleRow(resolveRowKey(row, rowIndex), val)"
            />
          </td>
          <td v-for="col in columns" :key="col.key" :style="{ textAlign: col.align ?? 'left' }">
            <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="rowIndex">
              {{ row[col.key] ?? '' }}
            </slot>
          </td>
          <td v-if="$slots.actions" style="text-align: right">
            <slot name="actions" :row="row" :index="rowIndex" />
          </td>
        </tr>
      </tbody>
      <tbody v-else>
        <tr>
          <td :colspan="columns.length + (selectable ? 1 : 0) + ($slots.actions ? 1 : 0)">
            <slot name="empty">
              <v-empty-state :title="emptyText" />
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
