<script setup lang="ts">
import AiSourcesDemo from '../.vitepress/demos/AiSourcesDemo.vue'
</script>

# VAiSources 引用来源

用于展示 RAG 检索或联网搜索命中文档，提供紧凑编号胶囊（`pills`）与摘要卡片（`cards`）双布局，超出 `maxVisible` 时自动折叠并支持一键展开；内置 `http/https` 安全协议校验。

## 在线演示

<demo-box title="卡片布局与胶囊布局切换">
  <ai-sources-demo />
  <template #code>

```vue
<template>
  <v-ai-sources :items="items" layout="cards" :max-visible="6" @select="onSelect" />
</template>
```

  </template>
</demo-box>

## Props & Events

| 属性         | 类型                       | 默认值       | 说明                             |
| ------------ | -------------------------- | ------------ | -------------------------------- |
| `items`      | `readonly VAiSourceItem[]` | **必填**     | 引用来源条目列表                 |
| `title`      | `string`                   | `'参考来源'` | 区块标题                         |
| `layout`     | `'pills' \| 'cards'`       | `'pills'`    | 展示布局                         |
| `maxVisible` | `number`                   | `6`          | 初始最多展示条数，超出部分可展开 |

- **Events**: `select: [item: VAiSourceItem]`

## TypeScript Types

```ts
export interface VAiSourceItem {
  id: string
  title: string
  url?: string
  domain?: string
  snippet?: string
  score?: number
}
```
