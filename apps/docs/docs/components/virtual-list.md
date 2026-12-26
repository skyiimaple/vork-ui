<script setup lang="ts">
import VirtualListDemo from '../.vitepress/demos/VirtualListDemo.vue'
</script>

# VVirtualList 虚拟列表

基于 `useVirtualList` 封装的零依赖高性能虚拟列表组件，支持定高（`O(1)`）与动态行高（前缀和 + 二分查找 + 滚动防抖补偿），适合渲染日志流、会话列表、万级选项等大数据量场景。

## 在线演示

<demo-box title="10,000 条数据 · 定高/动态行高切换与定位跳转">
  <virtual-list-demo />
  <template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VVirtualList } from 'vork-ui'

const listRef = ref<InstanceType<typeof VVirtualList> | null>(null)
const items = Array.from({ length: 10000 }, (_, i) => ({ id: i + 1, text: `第 ${i + 1} 条` }))
</script>

<template>
  <v-virtual-list ref="listRef" :items="items" height="320px" :item-height="48">
    <template #default="{ item }">
      <div style="padding: 0 14px; line-height: 48px">{{ item.text }}</div>
    </template>
  </v-virtual-list>
</template>
```

  </template>
</demo-box>

## Props

| 属性         | 类型                                                             | 默认值       | 说明                                       |
| ------------ | ---------------------------------------------------------------- | ------------ | ------------------------------------------ |
| `items`      | `readonly unknown[]`                                             | **必填**     | 数据源数组                                 |
| `height`     | `string`                                                         | `'360px'`    | 列表滚动容器高度                           |
| `itemHeight` | `number`                                                         | `44`         | 定高模式下为精确行高；动态模式下为估算高度 |
| `overscan`   | `number`                                                         | `6`          | 视口上下额外渲染的缓冲条数                 |
| `dynamic`    | `boolean`                                                        | `false`      | 是否开启动态行高测量与前缀和定位           |
| `itemKey`    | `string \| ((item: unknown, index: number) => string \| number)` | `'id'`       | 唯一键字段名或提取函数                     |
| `emptyText`  | `string`                                                         | `'暂无数据'` | 空数据提示文案                             |
| `bordered`   | `boolean`                                                        | `true`       | 是否显示外边框与圆角                       |

## Slots

| 插槽      | 作用域参数        | 说明             |
| --------- | ----------------- | ---------------- |
| `default` | `{ item, index }` | 列表项渲染内容   |
| `empty`   | —                 | 自定义空状态内容 |

## Exposed Methods

| 方法                | 说明                                             |
| ------------------- | ------------------------------------------------ |
| `scrollToIndex`     | `(index, { align?, behavior? })` 滚动到指定下标  |
| `scrollToOffset`    | `(offset, behavior?)` 滚动到指定像素偏移         |
| `invalidateHeights` | 清空动态行高测量缓存并重新计算（内容尺寸突变时） |
