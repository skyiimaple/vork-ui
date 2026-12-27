<script setup lang="ts">
import BreadcrumbDemo from '../.vitepress/demos/BreadcrumbDemo.vue'
</script>

# VBreadcrumb 面包屑

用于展示当前页面在多级层级结构中的位置，并支持快速返回上级路径。内置自定义分隔图标、禁用节点、超长路径自动折叠（保留首项、省略号与末尾项），以及容器宽度不足时自动收缩为单个图标菜单。

## 在线演示

<demo-box title="基础路径、窄宽收缩与深层折叠">
  <breadcrumb-demo />
  <template #code>

```vue
<script setup lang="ts">
import { VBreadcrumb, type VBreadcrumbItem } from 'vork-ui'

const items: VBreadcrumbItem[] = [
  { key: 'ws', label: 'Alice 的协作空间', icon: 'layers', disabled: true },
  { key: 'space', label: '产品研发空间', icon: 'folder' },
  { key: 'doc', label: '欢迎使用 Vork Space', icon: 'file-text' },
]

function onSelect(item: VBreadcrumbItem, index: number) {
  console.log('navigate:', item.key, index)
}
</script>

<template>
  <v-breadcrumb :items="items" :max-items="4" @select="onSelect" />
</template>
```

  </template>
</demo-box>

## Props & Events

| 属性            | 类型                         | 默认值            | 说明                                                                  |
| --------------- | ---------------------------- | ----------------- | --------------------------------------------------------------------- |
| `items`         | `readonly VBreadcrumbItem[]` | **必填**          | 层级路径数组，最后一项自动作为当前页（`aria-current="page"`）         |
| `separatorIcon` | `string`                     | `'chevron-right'` | 节点间分隔图标名称（来自 `VIcon` 图标体系）                           |
| `maxItems`      | `number`                     | `0`               | 最大展示项数；为 `0` 时不折叠，设置为 `>= 3` 且超出时自动折叠中间层级 |
| `collapsible`   | `boolean`                    | `true`            | 容器宽度不足时是否自动收缩为单个图标按钮（点击弹出完整路径菜单）      |
| `collapseIcon`  | `string`                     | `'ellipsis'`      | 宽度不足收缩时展示的图标名称                                          |

| 事件     | 参数                                     | 说明                             |
| -------- | ---------------------------------------- | -------------------------------- |
| `select` | `(item: VBreadcrumbItem, index: number)` | 点击非当前且未禁用的路径项时触发 |

### VBreadcrumbItem 类型

```ts
export interface VBreadcrumbItem {
  key: string
  label: string
  icon?: string
  href?: string
  disabled?: boolean
}
```
