<script setup lang="ts">
import AiConversationsDemo from '../.vitepress/demos/AiConversationsDemo.vue'
</script>

# VAiConversations 会话列表

左侧历史会话管理列表，内置新建对话按钮、按 `pinned` 与 `group` 自动分组、当前会话高亮及置顶 / 删除快捷操作。

## 在线演示

<demo-box title="分组、置顶、新建与删除会话">
  <ai-conversations-demo />
  <template #code>

```vue
<template>
  <v-ai-conversations
    v-model:active-id="activeId"
    :items="items"
    pinnable
    @create="createItem"
    @pin="togglePin"
    @delete="deleteItem"
  />
</template>
```

  </template>
</demo-box>

## Props

| 属性         | 类型                             | 默认值           | 说明                                        |
| ------------ | -------------------------------- | ---------------- | ------------------------------------------- |
| `items`      | `readonly VAiConversationItem[]` | **必填**         | 会话列表                                    |
| `activeId`   | `string \| null`                 | `null`           | 当前选中会话 ID（支持 `v-model:active-id`） |
| `showCreate` | `boolean`                        | `true`           | 是否展示顶部新建按钮                        |
| `createText` | `string`                         | `'新建对话'`     | 新建按钮文案                                |
| `emptyText`  | `string`                         | `'暂无历史会话'` | 空列表提示                                  |
| `deletable`  | `boolean`                        | `true`           | 是否显示删除按钮                            |
| `pinnable`   | `boolean`                        | `false`          | 是否显示置顶/取消置顶按钮                   |

## Events, Slots & Types

- **Events**: `update:activeId: [id: string]`、`select: [item: VAiConversationItem]`、`create: []`、`delete: [item: VAiConversationItem]`、`pin: [item: VAiConversationItem]`
- **Slots**: `header`、`item-actions`（`{ item: VAiConversationItem }`）

```ts
export interface VAiConversationItem {
  id: string
  title: string
  preview?: string
  group?: string
  updatedAt?: string
  pinned?: boolean
}
```
