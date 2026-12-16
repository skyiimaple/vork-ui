<script setup lang="ts">
import AiModelPickerDemo from '../.vitepress/demos/AiModelPickerDemo.vue'
</script>

# VAiModelPicker 模型选择器

面向多模型网关场景的选择器组件，自动按 `provider` 分组，支持关键词过滤、上下文窗口（`contextWindow`）以及能力标签展示。

## 在线演示

<demo-box title="多服务商模型检索与切换">
  <ai-model-picker-demo />
  <template #code>

```vue
<template>
  <v-ai-model-picker v-model="modelId" :models="models" />
</template>
```

  </template>
</demo-box>

## Props

| 属性          | 类型                        | 默认值           | 说明                              |
| ------------- | --------------------------- | ---------------- | --------------------------------- |
| `modelValue`  | `string \| null`            | `null`           | 当前选中模型 ID（支持 `v-model`） |
| `models`      | `readonly VAiModelOption[]` | **必填**         | 模型选项列表                      |
| `placeholder` | `string`                    | `'选择模型'`     | 未选中时的占位文本                |
| `searchable`  | `boolean`                   | `true`           | 是否开启关键词搜索框              |
| `disabled`    | `boolean`                   | `false`          | 是否禁用                          |
| `size`        | `'sm' \| 'md'`              | `'md'`           | 触发按钮尺寸                      |
| `emptyText`   | `string`                    | `'暂无匹配模型'` | 无匹配模型提示                    |

## Events & Types

- **Events**: `update:modelValue: [id: string]`、`change: [model: VAiModelOption]`

```ts
export interface VAiModelOption {
  id: string
  label: string
  provider?: string
  description?: string
  contextWindow?: string
  tags?: readonly string[]
  disabled?: boolean
}
```
