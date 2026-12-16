<script setup lang="ts">
import SelectDemo from '../.vitepress/demos/SelectDemo.vue'
</script>

# VSelect 选择器

自定义样式的下拉选择器，基于 `<teleport to="body">` 定位，自动检测视口空间决定向上或向下弹出，支持搜索过滤与选项辅助描述。

## 在线演示

<demo-box title="基础选择与可搜索选择">
  <select-demo />
  <template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VSelect, type SelectValue } from 'vork-ui'

const value = ref<SelectValue>('openai_compatible')
const options = [
  { label: 'OpenAI Compatible', value: 'openai_compatible', description: '通用协议' },
  { label: 'Anthropic Messages', value: 'anthropic' },
]
</script>

<template>
  <v-select v-model="value" :options="options" searchable />
</template>
```

  </template>
</demo-box>

## Props

| 属性          | 类型                       | 默认值           | 说明                                            |
| ------------- | -------------------------- | ---------------- | ----------------------------------------------- |
| `modelValue`  | `SelectValue \| null`      | `null`           | 当前选中值（`string \| number \| null`）        |
| `options`     | `readonly VSelectOption[]` | **必填**         | 选项数组                                        |
| `placeholder` | `string`                   | `'请选择'`       | 未选中时的占位文案                              |
| `searchable`  | `boolean`                  | `false`          | 是否在弹层顶部展示关键词搜索框                  |
| `disabled`    | `boolean`                  | `false`          | 是否禁用                                        |
| `invalid`     | `boolean`                  | `false`          | 校验失败状态                                    |
| `size`        | `'sm' \| 'md' \| 'lg'`     | `'md'`           | 触发器尺寸                                      |
| `emptyText`   | `string`                   | `'暂无匹配选项'` | 搜索无结果时的提示文案                          |
| `id`          | `string`                   | —                | 触发按钮 `id`（可配合 `VFormField` 的 `forId`） |

## Events

| 事件名              | 参数                   | 说明             |
| ------------------- | ---------------------- | ---------------- |
| `update:modelValue` | `(value: SelectValue)` | 选中项变化时触发 |
| `change`            | `(value: SelectValue)` | 选中项变化时触发 |

## TypeScript Types

```ts
export type SelectValue = string | number

export interface VSelectOption {
  label: string
  value: SelectValue
  disabled?: boolean
  description?: string
}
```
