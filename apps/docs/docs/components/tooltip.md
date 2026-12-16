<script setup lang="ts">
import TooltipDemo from '../.vitepress/demos/TooltipDemo.vue'
</script>

# VTooltip 文字提示

轻量悬浮提示组件，支持四个方向定位、额外说明文案（`detail`）与快捷键徽标（`shortcut`）。

## 在线演示

<demo-box title="四个方向与快捷键提示">
  <tooltip-demo />
  <template #code>

```vue
<template>
  <v-tooltip content="收起侧栏" detail="支持快捷键操作" shortcut="⌘B" placement="right">
    <v-button variant="outline">Hover 查看</v-button>
  </v-tooltip>
</template>
```

  </template>
</demo-box>

## Props & Slots

| 属性        | 类型                                     | 默认值    | 说明           |
| ----------- | ---------------------------------------- | --------- | -------------- |
| `content`   | `string`                                 | **必填**  | 主提示文案     |
| `detail`    | `string`                                 | —         | 次级说明文案   |
| `shortcut`  | `string`                                 | —         | 右侧快捷键徽标 |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'right'` | 弹出方位       |
| `disabled`  | `boolean`                                | `false`   | 是否禁用提示   |

- **Slots**: `default`（触发元素）
