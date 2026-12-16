<script setup lang="ts">
import FilterPillsDemo from '../.vitepress/demos/FilterPillsDemo.vue'
</script>

# VFilterPills 筛选胶囊

用于列表顶部的状态、分类或标签筛选，支持单选与多选（`multiple`）模式。

## 在线演示

<demo-box title="单选分类与多选标签筛选">
  <filter-pills-demo />
  <template #code>

```vue
<template>
  <v-filter-pills v-model="category" :options="categories" />
  <v-filter-pills v-model="tags" :options="tagOptions" multiple />
</template>
```

  </template>
</demo-box>

## Props

| 属性         | 类型                                    | 默认值   | 说明                       |
| ------------ | --------------------------------------- | -------- | -------------------------- |
| `modelValue` | `FilterValue \| readonly FilterValue[]` | **必填** | 单选时为标量，多选时为数组 |
| `options`    | `readonly VFilterPillOption[]`          | **必填** | 筛选项列表                 |
| `multiple`   | `boolean`                               | `false`  | 是否开启多选模式           |

## Events

| 事件名              | 参数                                    | 说明             |
| ------------------- | --------------------------------------- | ---------------- |
| `update:modelValue` | `(value: FilterValue \| FilterValue[])` | 选中项变化时触发 |
| `change`            | `(value: FilterValue \| FilterValue[])` | 选中项变化时触发 |

## TypeScript Types

```ts
export type FilterValue = string | number

export interface VFilterPillOption {
  label: string
  value: FilterValue
  count?: number
  disabled?: boolean
}
```
