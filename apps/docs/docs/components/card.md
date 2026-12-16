<script setup lang="ts">
import CardDemo from '../.vitepress/demos/CardDemo.vue'
</script>

# VCard & VStatCard

`VCard` 提供一致的面板边框、圆角与标题操作栏结构；`VStatCard` 专用于仪表盘关键指标与同比增量展示。

## 在线演示

<demo-box title="统计卡片与可交互内容卡片">
  <card-demo />
  <template #code>

```vue
<template>
  <v-stat-card
    label="内置组件数"
    value="39"
    delta="+100% 零依赖"
    delta-tone="success"
    icon="package"
    hint="仅依赖 Vue 3.5+"
  />

  <v-card title="卡片标题" subtitle="副标题说明" hoverable>
    <template #actions>
      <v-button size="sm">操作</v-button>
    </template>
    卡片正文
    <template #footer>底部栏</template>
  </v-card>
</template>
```

  </template>
</demo-box>

## VCard Props & Slots

| 属性        | 类型                             | 默认值  | 说明                       |
| ----------- | -------------------------------- | ------- | -------------------------- |
| `title`     | `string`                         | —       | 卡片标题                   |
| `subtitle`  | `string`                         | —       | 卡片副标题                 |
| `padding`   | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'`  | 内容区内边距档位           |
| `hoverable` | `boolean`                        | `false` | 是否开启悬停描边与阴影抬升 |

| 插槽      | 说明               |
| --------- | ------------------ |
| `header`  | 覆盖默认标题区     |
| `actions` | 头部右侧操作按钮区 |
| `default` | 卡片主体内容       |
| `footer`  | 卡片底部分割栏     |

## VStatCard Props & Slots

| 属性        | 类型               | 默认值      | 说明             |
| ----------- | ------------------ | ----------- | ---------------- |
| `label`     | `string`           | **必填**    | 指标名称         |
| `value`     | `string \| number` | **必填**    | 主指标数值       |
| `delta`     | `string`           | —           | 变化幅度徽标文本 |
| `deltaTone` | `BadgeTone`        | `'default'` | 变化徽标语义色调 |
| `icon`      | `string`           | —           | 右上角装饰图标   |
| `hint`      | `string`           | —           | 底部辅助说明文本 |

- **Slots**: `footer`（底部补充插槽）
