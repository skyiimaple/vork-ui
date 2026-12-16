<script setup lang="ts">
import DataTableDemo from '../.vitepress/demos/DataTableDemo.vue'
</script>

# VDataTable 数据表格

面向中后台列表场景的轻量表格组件，支持列排序、多选勾选框、`#cell-[key]` 与 `#actions` 具名插槽、加载态与空状态。

## 在线演示

<demo-box title="排序、行勾选、自定义单元格与加载/空态切换">
  <data-table-demo />
  <template #code>

```vue
<template>
  <v-data-table
    v-model:selected-keys="selectedKeys"
    v-model:sort-key="sortKey"
    v-model:sort-order="sortOrder"
    :columns="columns"
    :rows="rows"
    selectable
  >
    <template #cell-status="{ value }">
      <v-badge :tone="value === 'active' ? 'success' : 'warning'" dot>{{ value }}</v-badge>
    </template>
    <template #actions="{ row }">
      <v-button size="sm" variant="ghost">编辑</v-button>
    </template>
  </v-data-table>
</template>
```

  </template>
</demo-box>

## Props

| 属性           | 类型                                                         | 默认值       | 说明                                           |
| -------------- | ------------------------------------------------------------ | ------------ | ---------------------------------------------- |
| `columns`      | `readonly VTableColumn[]`                                    | **必填**     | 列配置                                         |
| `rows`         | `readonly RowRecord[]`                                       | **必填**     | 行数据数组                                     |
| `rowKey`       | `string \| ((row: RowRecord, index: number) => RowKeyValue)` | `'id'`       | 行唯一键字段名或提取函数                       |
| `loading`      | `boolean`                                                    | `false`      | 加载态                                         |
| `selectable`   | `boolean`                                                    | `false`      | 是否在首列展示复选框                           |
| `selectedKeys` | `readonly RowKeyValue[]`                                     | `[]`         | 已选中行键集合（支持 `v-model:selected-keys`） |
| `sortKey`      | `string`                                                     | —            | 当前排序列 `key`（支持 `v-model:sort-key`）    |
| `sortOrder`    | `'asc' \| 'desc'`                                            | —            | 当前排序方向（支持 `v-model:sort-order`）      |
| `emptyText`    | `string`                                                     | `'暂无数据'` | 空数据提示文案                                 |

## Events

| 事件名                | 参数                                           | 说明                 |
| --------------------- | ---------------------------------------------- | -------------------- |
| `update:selectedKeys` | `(keys: RowKeyValue[])`                        | 选中行变化时触发     |
| `update:sortKey`      | `(key: string)`                                | 排序列变化时触发     |
| `update:sortOrder`    | `(order: SortOrder)`                           | 排序方向变化时触发   |
| `sort`                | `(payload: { key: string; order: SortOrder })` | 点击可排序列头时触发 |

## Slots

| 插槽             | 作用域参数              | 说明                               |
| ---------------- | ----------------------- | ---------------------------------- |
| `cell-[col.key]` | `{ row, value, index }` | 自定义指定列的单元格内容           |
| `actions`        | `{ row, index }`        | 存在该插槽时自动追加右侧「操作」列 |
| `empty`          | —                       | 自定义空状态视图                   |

## TypeScript Types

```ts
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
```
