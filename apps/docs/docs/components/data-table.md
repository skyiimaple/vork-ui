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

| 属性                  | 类型                                                         | 默认值       | 说明                                                                      |
| --------------------- | ------------------------------------------------------------ | ------------ | ------------------------------------------------------------------------- |
| `columns`             | `readonly VTableColumn[]`                                    | **必填**     | 列配置                                                                    |
| `rows`                | `readonly RowRecord[]`                                       | **必填**     | 行数据数组                                                                |
| `rowKey`              | `string \| ((row: RowRecord, index: number) => RowKeyValue)` | `'id'`       | 行唯一键字段名或提取函数                                                  |
| `density`             | `'compact' \| 'default' \| 'comfortable'`                    | `'default'`  | 表格行密度，控制表头与单元格上下内边距                                    |
| `maxHeight`           | `string`                                                     | —            | 最大高度（如 `'360px'`），开启纵向滚动与粘性头                            |
| `stickyHeader`        | `boolean`                                                    | `false`      | 是否固定表头在滚动容器顶部                                                |
| `scrollX`             | `string \| number`                                           | —            | 表格最小宽度（如 `960` / `'960px'` / `'max-content'`），溢出时横向滚动    |
| `fixedSelection`      | `boolean`                                                    | 自动判断     | 复选框列是否固定在左侧（存在 `fixed: 'left'` 列时默认自动开启）           |
| `fixedActions`        | `boolean`                                                    | 自动判断     | 操作列是否固定在右侧（存在 `fixed: 'right'` 列时默认自动开启）            |
| `actionsWidth`        | `string`                                                     | `'96px'`     | 右侧「操作」列宽度（用于表头/表体分离对齐）                               |
| `actionsAlign`        | `'left' \| 'center' \| 'right'`                              | `'left'`     | 右侧「操作」列对齐方式                                                    |
| `virtual`             | `boolean`                                                    | `false`      | 开启纵向虚拟滚动（复用 `useVirtualList`）                                 |
| `rowHeight`           | `number`                                                     | 按密度自动   | 定高或动态行高初始估算值（`compact: 34 / default: 40 / comfortable: 48`） |
| `overscan`            | `number`                                                     | `6`          | 虚拟滚动上下额外缓冲行数                                                  |
| `dynamicRowHeight`    | `boolean`                                                    | `false`      | 是否启用动态行高测量（配合 `wrap: true` 列使用）                          |
| `columnSettings`      | `boolean`                                                    | `false`      | 是否在表头右上角显示列设置图标按钮                                        |
| `storageKey`          | `string`                                                     | —            | 列设置持久化到 `localStorage` 的存储键名                                  |
| `columnSettingsLabel` | `string`                                                     | `'列设置'`   | 列设置按钮与面板标题文案                                                  |
| `loading`             | `boolean`                                                    | `false`      | 加载态                                                                    |
| `selectable`          | `boolean`                                                    | `false`      | 是否在首列展示复选框                                                      |
| `selectedKeys`        | `readonly RowKeyValue[]`                                     | `[]`         | 已选中行键集合（支持 `v-model:selected-keys`）                            |
| `sortKey`             | `string`                                                     | —            | 当前排序列 `key`（支持 `v-model:sort-key`）                               |
| `sortOrder`           | `'asc' \| 'desc' \| null`                                    | —            | 当前排序方向，支持三态循环 `asc → desc → null`（默认）                    |
| `emptyText`           | `string`                                                     | `'暂无数据'` | 空数据提示文案                                                            |

## Events

| 事件名                  | 参数                                           | 说明                         |
| ----------------------- | ---------------------------------------------- | ---------------------------- |
| `update:selectedKeys`   | `(keys: RowKeyValue[])`                        | 选中行变化时触发             |
| `update:sortKey`        | `(key: string)`                                | 排序列变化时触发             |
| `update:sortOrder`      | `(order: SortOrder)`                           | 排序方向变化时触发           |
| `update:columnSettings` | `(settings: VTableColumnSetting[])`            | 列显隐、顺序或重置变化时触发 |
| `sort`                  | `(payload: { key: string; order: SortOrder })` | 点击可排序列头时触发         |

## Slots

| 插槽             | 作用域参数              | 说明                               |
| ---------------- | ----------------------- | ---------------------------------- |
| `toolbar`        | —                       | 表格顶部工具栏左侧自定义内容       |
| `cell-[col.key]` | `{ row, value, index }` | 自定义指定列的单元格内容           |
| `actions`        | `{ row, index }`        | 存在该插槽时自动追加右侧「操作」列 |
| `empty`          | —                       | 自定义空状态视图                   |
| `footer`         | —                       | 表格底部栏（如统计信息、分页器）   |

## Exposed Methods

| 方法                  | 说明                                                  |
| --------------------- | ----------------------------------------------------- |
| `resetColumnSettings` | 重置列显隐与顺序为默认值，并清除对应本地存储记录      |
| `scrollToIndex`       | 虚拟滚动模式下跳转到指定行（支持 `align`/`behavior`） |
| `scrollToOffset`      | 虚拟滚动模式下跳转到指定像素偏移                      |
| `invalidateHeights`   | 动态行高模式下清空行高缓存并重新计算                  |

## TypeScript Types

```ts
export interface VTableColumn {
  key: string
  label: string
  sortable?: boolean
  width?: string
  minWidth?: string
  align?: 'left' | 'center' | 'right'
  wrap?: boolean
  ellipsis?: boolean
  fixed?: 'left' | 'right'
  hideable?: boolean
  defaultVisible?: boolean
}

export interface VTableColumnSetting {
  key: string
  visible: boolean
}

export type SortOrder = 'asc' | 'desc' | null
export type TableDensity = 'compact' | 'default' | 'comfortable'
export type RowRecord = Record<string, unknown>
export type RowKeyValue = string | number
```
