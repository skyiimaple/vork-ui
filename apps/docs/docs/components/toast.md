<script setup lang="ts">
import ToastDemo from '../.vitepress/demos/ToastDemo.vue'
</script>

# VToastHost 轻提示

全局通知渲染容器，通过 `<teleport to="body">` 挂载在应用根节点一次即可，配合 [`useToast()`](/composables/use-toast) 使用。

## 在线演示

<demo-box title="全局 Toast 队列触发">
  <toast-demo />
  <template #code>

```vue
<script setup lang="ts">
import { VToastHost, VButton, useToast } from 'vork-ui'

const toast = useToast()
</script>

<template>
  <v-button @click="toast.success('保存成功')">提示</v-button>
  <v-toast-host position="top-right" />
</template>
```

  </template>
</demo-box>

## Props

| 属性       | 类型                            | 默认值        | 说明           |
| ---------- | ------------------------------- | ------------- | -------------- |
| `position` | `'top-right' \| 'bottom-right'` | `'top-right'` | 通知栈停靠位置 |
