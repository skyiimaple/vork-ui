<script setup lang="ts">
import AvatarDemo from '../.vitepress/demos/AvatarDemo.vue'
</script>

# VAvatar & VAvatarGroup

工作区成员头像与叠放头像组。`VAvatar` 在未提供图片或图片加载失败时自动回退为姓名首字母，并按姓名哈希分配稳定底色；`VAvatarGroup` 支持最大展示数量与 `+N` 溢出折叠提示。

## 在线演示

<demo-box title="尺寸、形状、在线状态与头像组">
  <avatar-demo />
  <template #code>

```vue
<script setup lang="ts">
import { VAvatar, VAvatarGroup, type VAvatarItem } from 'vork-ui'

const members: VAvatarItem[] = [
  { id: '1', name: 'Maple Lin', status: 'online' },
  { id: '2', name: '林知夏', status: 'busy' },
  { id: '3', name: 'Alex Chen', status: 'away' },
  { id: '4', name: '苏禾', color: '#0ea5e9', status: 'online' },
  { id: '5', name: 'Grace Wu', status: 'offline' },
]
</script>

<template>
  <v-avatar name="Maple Lin" size="md" status="online" />
  <v-avatar name="Vork UI" size="lg" shape="rounded" color="#0d9488" />
  <v-avatar-group :items="members" :max="4" size="md" />
</template>
```

  </template>
</demo-box>

## VAvatar Props

| 属性     | 类型                                             | 默认值      | 说明                                                        |
| -------- | ------------------------------------------------ | ----------- | ----------------------------------------------------------- |
| `name`   | `string`                                         | `''`        | 成员姓名，用于生成首字母回退与默认哈希底色                  |
| `src`    | `string`                                         | `''`        | 头像图片地址；为空或加载失败时自动回退为首字母              |
| `alt`    | `string`                                         | `''`        | 图片 `alt` 文本；未传时默认回退为 `name`                    |
| `size`   | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number` | `'md'`      | 预设尺寸（20/26/32/40/52px）或自定义像素数值                |
| `shape`  | `'circle' \| 'rounded'`                          | `'circle'`  | 圆形或圆角方形                                              |
| `color`  | `string`                                         | `''`        | 自定义背景色；未传时根据 `name` 自动分配内置 8 色调色板之一 |
| `status` | `'online' \| 'away' \| 'busy' \| 'offline'`      | `undefined` | 右下角在线状态圆点                                          |

## VAvatarGroup Props & Events

| 属性    | 类型                                             | 默认值     | 说明                                                  |
| ------- | ------------------------------------------------ | ---------- | ----------------------------------------------------- |
| `items` | `readonly VAvatarItem[]`                         | **必填**   | 成员列表（`id`、`name`、`src?`、`color?`、`status?`） |
| `max`   | `number`                                         | `4`        | 最多直接展示的头像数，超出部分折叠为 `+N`             |
| `size`  | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number` | `'sm'`     | 统一控制组内头像与 `+N` 徽章尺寸                      |
| `shape` | `'circle' \| 'rounded'`                          | `'circle'` | 统一控制组内头像形状                                  |

| 事件             | 参数                                    | 说明                         |
| ---------------- | --------------------------------------- | ---------------------------- |
| `select`         | `(item: VAvatarItem)`                   | 点击组内单个头像时触发       |
| `overflow-click` | `(hiddenItems: readonly VAvatarItem[])` | 点击 `+N` 溢出折叠按钮时触发 |
