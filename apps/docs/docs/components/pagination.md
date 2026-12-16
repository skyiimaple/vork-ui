<script setup lang="ts">
import PaginationDemo from '../.vitepress/demos/PaginationDemo.vue'
</script>

# VPagination 分页

与 Vork 后端四字段分页契约（`pageIndex` 从 `1` 开始、`pageSize`、`total`）保持一致的分页组件。

## 在线演示

<demo-box title="页码切换与每页条数选择">
  <pagination-demo />
  <template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VPagination } from 'vork-ui'

const pageIndex = ref(1)
const pageSize = ref(20)
</script>

<template>
  <v-pagination v-model:page-index="pageIndex" v-model:page-size="pageSize" :total="156" />
</template>
```

  </template>
</demo-box>

## Props

| 属性              | 类型                | 默认值              | 说明                    |
| ----------------- | ------------------- | ------------------- | ----------------------- |
| `pageIndex`       | `number`            | **必填**            | 当前页码（从 `1` 开始） |
| `pageSize`        | `number`            | **必填**            | 每页条数                |
| `total`           | `number`            | **必填**            | 数据总条数              |
| `pageSizeOptions` | `readonly number[]` | `[10, 20, 50, 100]` | 可选每页条数列表        |

## Events

| 事件名             | 参数                                                 | 说明                   |
| ------------------ | ---------------------------------------------------- | ---------------------- |
| `update:pageIndex` | `(value: number)`                                    | 页码变化时触发         |
| `update:pageSize`  | `(value: number)`                                    | 每页条数变化时触发     |
| `change`           | `(payload: { pageIndex: number; pageSize: number })` | 分页状态变化时统一触发 |
