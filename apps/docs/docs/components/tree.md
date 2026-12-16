<script setup lang="ts">
import TreeDemo from '../.vitepress/demos/TreeDemo.vue'
</script>

# VTree 树形控件

用于展示层级目录、菜单权限树或文档大纲，支持受控/非受控展开与选中，以及自定义节点插槽。

## 在线演示

<demo-box title="目录树展开与节点选中">
  <tree-demo />
  <template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VTree, type TreeNodeId } from 'vork-ui'

const selectedId = ref<TreeNodeId | null>('tokens')
const nodes = [
  {
    id: 'ui',
    label: 'packages/ui',
    icon: 'package',
    children: [{ id: 'tokens', label: 'theme.css', icon: 'file-code-2' }],
  },
]
</script>

<template>
  <v-tree v-model:selected-id="selectedId" :nodes="nodes" default-expand-all />
</template>
```

  </template>
</demo-box>

## Props

| 属性               | 类型                    | 默认值      | 说明                                                |
| ------------------ | ----------------------- | ----------- | --------------------------------------------------- |
| `nodes`            | `readonly VTreeNode[]`  | **必填**    | 树节点数据源                                        |
| `selectedId`       | `TreeNodeId \| null`    | `null`      | 当前选中节点 ID（支持 `v-model:selected-id`）       |
| `expandedIds`      | `readonly TreeNodeId[]` | `undefined` | 受控展开节点 ID 集合（支持 `v-model:expanded-ids`） |
| `defaultExpandAll` | `boolean`               | `false`     | 非受控模式下是否默认展开全部节点                    |
| `selectable`       | `boolean`               | `true`      | 是否允许点击选中节点                                |

## Events & Slots

| 事件名               | 参数                  | 说明                   |
| -------------------- | --------------------- | ---------------------- |
| `update:selectedId`  | `(id: TreeNodeId)`    | 选中节点变化时触发     |
| `update:expandedIds` | `(ids: TreeNodeId[])` | 展开节点集合变化时触发 |
| `select`             | `(node: VTreeNode)`   | 点击选中节点时触发     |

| 插槽   | 作用域参数                                                                 | 说明               |
| ------ | -------------------------------------------------------------------------- | ------------------ |
| `node` | `{ node: VTreeNode; depth: number; expanded: boolean; selected: boolean }` | 自定义节点内容渲染 |

## TypeScript Types

```ts
export type TreeNodeId = string | number

export interface VTreeNode {
  id: TreeNodeId
  label: string
  icon?: string
  disabled?: boolean
  children?: readonly VTreeNode[]
}
```
