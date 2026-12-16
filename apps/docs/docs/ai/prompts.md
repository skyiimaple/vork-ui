<script setup lang="ts">
import AiPromptsDemo from '../.vitepress/demos/AiPromptsDemo.vue'
</script>

# VAiPrompts 快捷提示词

用于空会话开场引导或回答下方的追问建议，提供 `grid`（卡片网格）、`list`（纵向列表）与 `wrap`（流式胶囊）三种布局。

## 在线演示

<demo-box title="三种提示词布局切换">
  <ai-prompts-demo />
  <template #code>

```vue
<template>
  <v-ai-prompts title="推荐问题" :items="items" layout="grid" @select="onSelect" />
</template>
```

  </template>
</demo-box>

## Props, Events & Types

| 属性     | 类型                         | 默认值   | 说明           |
| -------- | ---------------------------- | -------- | -------------- |
| `items`  | `readonly VAiPromptItem[]`   | **必填** | 提示词条目数组 |
| `title`  | `string`                     | —        | 分组标题       |
| `layout` | `'grid' \| 'list' \| 'wrap'` | `'grid'` | 布局模式       |

- **Events**: `select: [item: VAiPromptItem]`

```ts
export interface VAiPromptItem {
  id: string
  label: string
  prompt?: string
  description?: string
  icon?: string
  badge?: string
  disabled?: boolean
}
```
