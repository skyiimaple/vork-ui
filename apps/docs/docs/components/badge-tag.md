<script setup lang="ts">
import BadgeTagDemo from '../.vitepress/demos/BadgeTagDemo.vue'
</script>

# VBadge & VTag

`VBadge` 用于展示轻量状态标识（支持圆点与呼吸脉冲动画）；`VTag` 用于分类标签的选中与关闭交互。

## 在线演示

<demo-box title="7 种语义色调徽标与可关闭标签">
  <badge-tag-demo />
  <template #code>

```vue
<template>
  <v-badge tone="success" dot pulse>运行中</v-badge>
  <v-badge tone="violet">AI Gateway</v-badge>

  <v-tag icon="tag" clickable closable :selected="true" @close="onClose"> Vue 3 </v-tag>
</template>
```

  </template>
</demo-box>

## VBadge Props & Slots

| 属性    | 类型                                                                                | 默认值      | 说明                       |
| ------- | ----------------------------------------------------------------------------------- | ----------- | -------------------------- |
| `tone`  | `'default' \| 'accent' \| 'info' \| 'success' \| 'warning' \| 'danger' \| 'violet'` | `'default'` | 语义色调                   |
| `dot`   | `boolean`                                                                           | `false`     | 是否在左侧显示状态圆点     |
| `pulse` | `boolean`                                                                           | `false`     | 是否为圆点开启脉冲扩散动画 |

- **Slots**: `default`（徽标文字内容）

## VTag Props / Events / Slots

| 属性        | 类型      | 默认值  | 说明                       |
| ----------- | --------- | ------- | -------------------------- |
| `icon`      | `string`  | —       | 前置图标名称               |
| `closable`  | `boolean` | `false` | 是否显示关闭按钮           |
| `selected`  | `boolean` | `false` | 是否处于选中高亮态         |
| `clickable` | `boolean` | `false` | 是否呈可点击手型与悬停高亮 |

- **Events**: `click: []`、`close: []`
- **Slots**: `default`（标签文本）
