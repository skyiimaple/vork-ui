<script setup lang="ts">
import MessageDemo from '../.vitepress/demos/MessageDemo.vue'
</script>

# VMessageHost 全局消息

居中轻量级反馈容器，通过 `<teleport to="body">` 挂载在应用根节点一次即可，配合 [`useMessage()`](/composables/use-message) 使用。支持 **上 / 中 / 下**（`top` / `center` / `bottom`）三种停靠位置，以及通过 `offset` 自定义垂直高度。

## 在线演示

<demo-box title="语义、位置（上/中/下）与自定义高度">
  <message-demo />
  <template #code>

```vue
<script setup lang="ts">
import { VMessageHost, VButton, useMessage } from 'vork-ui'

const message = useMessage()
</script>

<template>
  <v-button @click="message.success('保存成功')">顶部默认</v-button>
  <v-button @click="message.info('居中提示', { placement: 'center' })">居中弹出</v-button>
  <v-button @click="message.warning('底部提示', { placement: 'bottom', offset: 48 })">
    底部距底 48px
  </v-button>
  <v-button @click="message.success('自定义高度', { placement: 'top', offset: '25vh' })">
    距顶 25vh
  </v-button>
  <v-message-host placement="top" :offset="20" />
</template>
```

  </template>
</demo-box>

## Props

| 属性        | 类型                            | 默认值                                      | 说明                                                                      |
| ----------- | ------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------- |
| `placement` | `'top' \| 'center' \| 'bottom'` | `'top'`                                     | 默认垂直停靠位置（上 / 中 / 下），单条消息可通过 `options.placement` 覆盖 |
| `offset`    | `number \| string`              | `top`/`bottom` 为 `20px`，`center` 为 `50%` | 默认垂直偏移/高度（数字按 `px` 处理，字符串支持 `vh`、`%` 等 CSS 长度）   |
| `maxCount`  | `number`                        | `undefined`                                 | 同时展示的最大消息条数（超出时保留最新条目）                              |
