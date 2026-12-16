<script setup lang="ts">
import ProgressSkeletonDemo from '../.vitepress/demos/ProgressSkeletonDemo.vue'
</script>

# VProgressBar & VSkeleton

`VProgressBar` 用于展示配额或任务完成百分比，并随 `warningAt` / `dangerAt` 阈值自动切换语义颜色；`VSkeleton` 提供文本、矩形与圆形骨架占位。

## 在线演示

<demo-box title="阈值变色进度条与多形态骨架屏">
  <progress-skeleton-demo />
  <template #code>

```vue
<template>
  <v-progress-bar :value="85" show-label label="每日 Token 配额" size="md" />
  <v-skeleton variant="circle" width="42px" height="42px" />
  <v-skeleton variant="text" :lines="2" />
  <v-skeleton variant="rect" height="64px" />
</template>
```

  </template>
</demo-box>

## VProgressBar Props

| 属性        | 类型           | 默认值   | 说明                         |
| ----------- | -------------- | -------- | ---------------------------- |
| `value`     | `number`       | **必填** | 当前数值                     |
| `max`       | `number`       | `100`    | 最大值                       |
| `warningAt` | `number`       | `80`     | 达到该百分比时切换为警告色   |
| `dangerAt`  | `number`       | `100`    | 达到该百分比时切换为危险色   |
| `showLabel` | `boolean`      | `false`  | 是否显示顶部标签与百分比数值 |
| `size`      | `'sm' \| 'md'` | `'sm'`   | 进度条高度尺寸               |
| `label`     | `string`       | —        | 左侧说明文案                 |

## VSkeleton Props

| 属性      | 类型                           | 默认值   | 说明                                            |
| --------- | ------------------------------ | -------- | ----------------------------------------------- |
| `variant` | `'text' \| 'rect' \| 'circle'` | `'text'` | 骨架形态                                        |
| `lines`   | `number`                       | `1`      | `variant="text"` 时的行数（末行自动缩短为 68%） |
| `width`   | `string`                       | —        | 自定义宽度（如 `'42px'`、`'60%'`）              |
| `height`  | `string`                       | —        | 自定义高度（如 `'42px'`、`'80px'`）             |
