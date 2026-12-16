<script setup lang="ts">
import CommandPaletteDemo from '../.vitepress/demos/CommandPaletteDemo.vue'
</script>

# VCommandPalette 命令面板

全局快捷命令与路由检索面板，支持分组显示、关键词模糊匹配、上下方向键与回车选择，默认绑定 `⌘K` / `Ctrl+K`。

## 在线演示

<demo-box title="命令搜索与键盘导航">
  <command-palette-demo />
  <template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VCommandPalette, type VCommandItem } from 'vork-ui'

const open = ref(false)
const items: VCommandItem[] = [
  { id: 'new', label: '新建文章', group: '快捷操作', icon: 'notebook-pen', shortcut: 'N' },
]
</script>

<template>
  <v-command-palette v-model:open="open" :items="items" @select="onSelect" />
</template>
```

  </template>
</demo-box>

## Props

| 属性             | 类型                      | 默认值                    | 说明                                |
| ---------------- | ------------------------- | ------------------------- | ----------------------------------- |
| `open`           | `boolean \| undefined`    | `undefined`               | 控制显隐（支持 `v-model:open`）     |
| `items`          | `readonly VCommandItem[]` | **必填**                  | 命令列表                            |
| `placeholder`    | `string`                  | `'输入命令或搜索关键词…'` | 搜索框占位文案                      |
| `emptyText`      | `string`                  | `'没有匹配的命令'`        | 无匹配项时提示                      |
| `enableShortcut` | `boolean`                 | `true`                    | 是否响应全局 `⌘K` / `Ctrl+K` 快捷键 |

## Events & Types

| 事件名        | 参数                   | 说明               |
| ------------- | ---------------------- | ------------------ |
| `update:open` | `(value: boolean)`     | 开关状态变化时触发 |
| `select`      | `(item: VCommandItem)` | 选中某条命令时触发 |

```ts
export interface VCommandItem {
  id: string
  label: string
  group?: string
  description?: string
  icon?: string
  shortcut?: string
  keywords?: readonly string[]
}
```
