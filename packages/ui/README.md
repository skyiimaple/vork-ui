# vork-ui

[![npm version](https://img.shields.io/npm/v/vork-ui?color=f97316)](https://www.npmjs.com/package/vork-ui) [![npm downloads](https://img.shields.io/npm/dm/vork-ui?color=f97316)](https://www.npmjs.com/package/vork-ui) [![license](https://img.shields.io/npm/l/vork-ui)](../../LICENSE)

零第三方运行时依赖的 Vue 3 UI 组件库，内置 Warm Studio × Obsidian 双主题设计令牌（`--vk-*`）、十字交点折叠应用壳层（`VAppShell`）、AI 对话套件与静态/动效 SVG 图标体系。

- **在线文档与演示**：<https://ui.vorkweb.cn>
- **变更日志**：[`CHANGELOG.md`](./CHANGELOG.md)
- **前置依赖**：`vue >= 3.5.0`

## 安装

```bash
pnpm add vork-ui
# 或
npm install vork-ui
```

## 快速上手

在应用入口文件（`main.ts`）引入组件样式：

```ts
import { createApp } from 'vue'
import 'vork-ui/style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

若仅需 CSS 设计令牌：

```ts
import 'vork-ui/tokens.css'
```

按需具名导入组件与组合式函数：

```vue
<script setup lang="ts">
import { VAppShell, VButton, VMessageHost, useMessage } from 'vork-ui'

const message = useMessage()
</script>

<template>
  <v-app-shell>
    <v-button variant="primary" @click="message.success('操作成功')">保存</v-button>
  </v-app-shell>
  <v-message-host />
</template>
```

## 子路径导出

| 入口                 | 说明                                                                           |
| -------------------- | ------------------------------------------------------------------------------ |
| `vork-ui`            | 全部 60 个组件、6 个组合式函数与图标工具                                       |
| `vork-ui/icons`      | `VIcon`、`VMotionSvg`、`registerIcons`、`loadRemoteIcons`、`sanitizeSvgMarkup` |
| `vork-ui/style.css`  | 完整组件样式与主题令牌                                                         |
| `vork-ui/tokens.css` | 仅 Warm Studio × Obsidian 设计令牌                                             |

## License

[MIT](../../LICENSE)
