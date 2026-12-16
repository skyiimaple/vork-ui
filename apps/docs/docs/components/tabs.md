<script setup lang="ts">
import TabsDemo from '../.vitepress/demos/TabsDemo.vue'
</script>

# VSegmented & VTabs

`VSegmented` 用于紧凑的视图切换或时间范围切换；`VTabs` 用于页面或卡片内的多标签页切换（支持 `line` 与 `pill` 两种风格）。

## 在线演示

<demo-box title="分段控制器与双风格标签页">
  <tabs-demo />
  <template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VSegmented, VTabs } from 'vork-ui'

const range = ref('7d')
const tab = ref('overview')
</script>

<template>
  <v-segmented
    v-model="range"
    :options="[
      { label: '近 7 天', value: '7d', count: 24 },
      { label: '近 30 天', value: '30d' },
    ]"
  />
  <v-tabs
    v-model="tab"
    variant="line"
    :items="[
      { label: '概览', value: 'overview', icon: 'layout-dashboard' },
      { label: '日志', value: 'logs', badge: 12 },
    ]"
  >
    <div>标签内容</div>
  </v-tabs>
</template>
```

  </template>
</demo-box>

## VSegmented Props / Events / Types

| 属性         | 类型                          | 默认值   | 说明                             |
| ------------ | ----------------------------- | -------- | -------------------------------- |
| `modelValue` | `SegmentedValue`              | **必填** | 当前选中值（`string \| number`） |
| `options`    | `readonly VSegmentedOption[]` | **必填** | 分段选项列表                     |
| `size`       | `'sm' \| 'md'`                | `'md'`   | 控件尺寸                         |

- **Events**: `update:modelValue: [value: SegmentedValue]`、`change: [value: SegmentedValue]`

```ts
export type SegmentedValue = string | number

export interface VSegmentedOption {
  label: string
  value: SegmentedValue
  count?: number
  icon?: string
  disabled?: boolean
}
```

## VTabs Props / Events / Slots / Types

| 属性         | 类型                  | 默认值   | 说明                                 |
| ------------ | --------------------- | -------- | ------------------------------------ |
| `modelValue` | `TabValue`            | **必填** | 当前激活标签值（`string \| number`） |
| `items`      | `readonly VTabItem[]` | **必填** | 标签页项配置                         |
| `variant`    | `'line' \| 'pill'`    | `'line'` | 视觉风格：下划线线条或胶囊背景       |

- **Events**: `update:modelValue: [value: TabValue]`、`change: [value: TabValue]`
- **Slots**: `default`（`role="tabpanel"` 内容区域）

```ts
export type TabValue = string | number

export interface VTabItem {
  label: string
  value: TabValue
  icon?: string
  disabled?: boolean
  badge?: string | number
}
```
