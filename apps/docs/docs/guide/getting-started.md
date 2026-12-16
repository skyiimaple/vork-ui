# 快速开始

`vork-ui` 是零第三方运行时依赖的 Vue 3 组件库与 SVG 图标系统。

## 环境要求

- **Vue**: `>= 3.5.0`（唯一的 `peerDependency`）
- **Node.js**: 推荐 `>= 22.12.0`
- **构建工具**: Vite 5 / 6 / 7 或任意支持 ESM + CSS 导入的现代打包器

## 安装

::: code-group

```bash [pnpm]
pnpm add vork-ui
```

```bash [npm]
npm install vork-ui
```

:::

## 引入样式与组件

在应用入口（例如 `src/main.ts`）中引入完整组件样式：

```ts
import { createApp } from 'vue'
import 'vork-ui/style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

如果你仅希望复用 Warm Studio × Obsidian 设计令牌而不使用组件样式，可以单独导入 `tokens.css`：

```ts
import 'vork-ui/tokens.css'
```

## 子路径导出

`package.json` 提供了以下四个导出入口：

| 入口路径             | 说明                                                                                                      |
| -------------------- | --------------------------------------------------------------------------------------------------------- |
| `vork-ui`            | 全部 39 个组件、3 个 Composables、图标组件与 TypeScript 类型                                              |
| `vork-ui/icons`      | 仅图标系统（`VIcon`、`VMotionSvg`、`STATIC_ICONS`、`MOTION_ICONS`、`registerIcons`、`sanitizeSvgMarkup`） |
| `vork-ui/style.css`  | 设计令牌与所有组件的完整 CSS                                                                              |
| `vork-ui/tokens.css` | 仅 `--vk-*` 亮/暗双主题 CSS Custom Properties                                                             |

## 最小可运行示例

下面演示了如何使用 `VAppShell`、`VSidebar`、`VTopbar`、`VThemeToggle` 与 `VButton` 搭建一个带十字交点折叠能力的应用工作台：

```vue
<script setup lang="ts">
import {
  VAppShell,
  VButton,
  VIcon,
  VSidebar,
  VThemeToggle,
  VToastHost,
  VTopbar,
  useToast,
} from 'vork-ui'

const toast = useToast()
</script>

<template>
  <v-app-shell collapse-mode="hidden" storage-key="app:sidebar">
    <template #sidebar="{ collapsed }">
      <v-sidebar :collapsed="collapsed">
        <template #brand>
          <v-icon name="brand-vork" :size="22" />
          <span v-if="!collapsed">My Workspace</span>
        </template>
      </v-sidebar>
    </template>

    <template #topbar>
      <v-topbar>
        <template #right>
          <v-theme-toggle />
          <v-button variant="primary" icon="plus" @click="toast.success('新建成功')">
            新建
          </v-button>
        </template>
      </v-topbar>
    </template>

    <main style="padding: 24px">内容区域</main>
  </v-app-shell>

  <v-toast-host />
</template>
```

## 下一步

- 查看 [主题与设计令牌](/guide/theming) 了解 `--vk-*` 变量体系与暗色模式集成。
- 前往 [组件总览](/components/overview) 交互式体验所有 39 个组件。
- 浏览 [图标与动效 SVG](/icons/) 检索全部 147 个内置图标。
