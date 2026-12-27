<script setup lang="ts">
import ContextMenuDemo from '../.vitepress/demos/ContextMenuDemo.vue'
</script>

# VContextMenu 右键菜单

包裹任意内容区域，在鼠标右键（`contextmenu`）或编程调用 `openAt(x, y)` 时通过 `<teleport to="body">` 弹出上下文菜单，自动限制在视口边界内，支持快捷键提示、分隔线、禁用项与危险操作样式，点击外部或按 `Esc` 关闭。

## 在线演示

<demo-box title="右键触发、快捷键提示与编程打开">
  <context-menu-demo />
  <template #code>

```vue
<script setup lang="ts">
import { VContextMenu, type VContextMenuItem } from 'vork-ui'

const items: VContextMenuItem[] = [
  { key: 'open', label: '打开文件', icon: 'file-text', shortcut: 'Enter' },
  { key: 'rename', label: '重命名', icon: 'pencil', shortcut: 'F2' },
  { key: 'sep', separator: true },
  { key: 'delete', label: '移至回收站', icon: 'trash-2', shortcut: '⌘⌫', danger: true },
]

function onSelect(key: string) {
  console.log('selected:', key)
}
</script>

<template>
  <v-context-menu :items="items" @select="onSelect">
    <div class="target-area">在此区域右键点击</div>
  </v-context-menu>
</template>
```

  </template>
</demo-box>

## Props、Events、Slots & Expose

| 属性       | 类型                          | 默认值   | 说明                     |
| ---------- | ----------------------------- | -------- | ------------------------ |
| `items`    | `readonly VContextMenuItem[]` | **必填** | 菜单项与分隔线配置列表   |
| `disabled` | `boolean`                     | `false`  | 为 `true` 时禁用右键触发 |

| 事件     | 参数                                    | 说明                     |
| -------- | --------------------------------------- | ------------------------ |
| `select` | `(key: string, item: VContextMenuItem)` | 点击可用菜单项时触发     |
| `open`   | `(coords: { x: number; y: number })`    | 菜单打开后触发，返回坐标 |
| `close`  | `()`                                    | 菜单关闭时触发           |

| 插槽      | 作用域参数                                         | 说明                                       |
| --------- | -------------------------------------------------- | ------------------------------------------ |
| `default` | `{ open: boolean, openAt: (x, y) => void, close }` | 右键触发区域；可直接使用 `openAt` 手动弹出 |

组件实例同时通过 `defineExpose` 暴露 `openAt(x, y)`、`close()` 与 `open` 状态。

### VContextMenuItem 类型

```ts
export interface VContextMenuItem {
  key: string
  label?: string
  icon?: string
  shortcut?: string
  danger?: boolean
  disabled?: boolean
  separator?: boolean
}
```
