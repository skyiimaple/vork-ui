<script setup lang="ts">
import PopoverDropdownDemo from '../.vitepress/demos/PopoverDropdownDemo.vue'
</script>

# VPopover & VDropdown

`VPopover` 用于承载任意自定义浮层内容；`VDropdown` 用于标准动作菜单（支持图标、分隔线、禁用项与危险高亮）。

## 在线演示

<demo-box title="气泡浮层与下拉操作菜单">
  <popover-dropdown-demo />
  <template #code>

```vue
<template>
  <v-popover placement="bottom" width="280px">
    <template #trigger>
      <v-button variant="outline">打开 Popover</v-button>
    </template>
    <template #default="{ close }">
      <v-button size="sm" @click="close()">关闭</v-button>
    </template>
  </v-popover>

  <v-dropdown
    :items="[
      { key: 'edit', label: '编辑', icon: 'pencil' },
      { key: 'sep', separator: true },
      { key: 'delete', label: '删除', icon: 'trash-2', danger: true },
    ]"
    @select="onSelect"
  >
    <template #trigger>
      <v-button>更多操作</v-button>
    </template>
  </v-dropdown>
</template>
```

  </template>
</demo-box>

## VPopover Props / Events / Slots

| 属性        | 类型                                     | 默认值      | 说明                                |
| ----------- | ---------------------------------------- | ----------- | ----------------------------------- |
| `open`      | `boolean \| undefined`                   | `undefined` | 受控开关状态（支持 `v-model:open`） |
| `trigger`   | `'click' \| 'hover'`                     | `'click'`   | 触发方式                            |
| `placement` | `'bottom' \| 'top' \| 'left' \| 'right'` | `'bottom'`  | 弹出位置                            |
| `width`     | `string`                                 | `'320px'`   | 浮层宽度                            |

- **Events**: `update:open: [value: boolean]`
- **Slots**: `trigger`（`{ open: boolean }`）、`default`（`{ close: () => void }`）

## VDropdown Props / Events / Slots / Types

| 属性    | 类型                       | 默认值    | 说明         |
| ------- | -------------------------- | --------- | ------------ |
| `items` | `readonly VDropdownItem[]` | **必填**  | 菜单项配置   |
| `align` | `'start' \| 'end'`         | `'start'` | 水平对齐方向 |

- **Events**: `select: [key: string, item: VDropdownItem]`
- **Slots**: `trigger`（`{ open: boolean }`）

```ts
export interface VDropdownItem {
  key: string
  label?: string
  icon?: string
  danger?: boolean
  disabled?: boolean
  separator?: boolean
}
```
