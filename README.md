# vork-ui

简体中文 | [English](./README.en.md)

[![npm version](https://img.shields.io/npm/v/vork-ui?color=f97316)](https://www.npmjs.com/package/vork-ui) [![npm downloads](https://img.shields.io/npm/dm/vork-ui?color=f97316)](https://www.npmjs.com/package/vork-ui) [![license](https://img.shields.io/npm/l/vork-ui)](./LICENSE)

零第三方运行时依赖的 Vue 3 UI 组件库（pnpm Monorepo）：内置 Warm Studio × Obsidian 双主题设计令牌、可折叠应用壳层（`VAppShell`）、AI / Agent 对话套件、工作区基础组件，以及静态与动效 SVG 图标体系。

- **在线文档与演示**：<https://ui.vorkweb.cn>
- **npm 包**：[`vork-ui`](https://www.npmjs.com/package/vork-ui)（使用说明见 [`packages/ui/README.md`](./packages/ui/README.md)）
- **运行要求**：Node.js `>= 22.12.0` / pnpm `10.33.3` / Vue `>= 3.5.0`

## 核心特性

- **零第三方运行时依赖**：仅依赖 `vue >= 3.5.0`，开箱即用且支持 Tree-shaking 按需引入。
- **双主题设计令牌**：基于 `--vk-*` CSS 变量体系，内置亮暗双主题与 `useTheme()` 管理能力，统一适配管理后台、博客、工具站与协同工作台。
- **60 个组件 + 6 个组合式函数**：覆盖应用壳层、表单、数据表格与虚拟滚动、浮层反馈（含 `VMessageHost` / `VToastHost` / `VContextMenu`）、工作区基础组件与 11 个 AI / Agent 专属组件。
- **内置 SVG 与远程图标体系**：包含 165 个静态图标与 14 个动效 SVG，内置 XSS 安全消毒、作用域隔离，以及 `loadRemoteIcons()` 远程清单加载（支持 `localStorage` 缓存与 ETag 校验）。

## 快速上手

```bash
pnpm add vork-ui
```

```ts
import { createApp } from 'vue'
import 'vork-ui/style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

```vue
<script setup lang="ts">
import { VButton, useMessage } from 'vork-ui'

const message = useMessage()
</script>

<template>
  <v-button variant="primary" @click="message.success('准备就绪')">开始使用</v-button>
</template>
```

完整组件示例与 API 文档请访问 <https://ui.vorkweb.cn> 或查看 [`packages/ui/README.md`](./packages/ui/README.md)。

## 架构与仓库结构

![vork-ui 架构图](./docs/architecture.svg)

| 目录          | 包名           | 职责                                                             |
| ------------- | -------------- | ---------------------------------------------------------------- |
| `packages/ui` | `vork-ui`      | 组件库源码、样式令牌、图标体系与构建产物（发布至 npm）           |
| `apps/docs`   | `vork-ui-docs` | VitePress 中文文档站与交互演示（部署至 <https://ui.vorkweb.cn>） |

## 本地开发与常用脚本

文档站直接消费组件库构建产物（`packages/ui/dist`），修改组件源码后需重新执行 `pnpm build:ui`。

| 命令                 | 说明                                                              |
| -------------------- | ----------------------------------------------------------------- |
| `pnpm dev`           | 构建组件库并启动 VitePress 文档站（默认 `http://127.0.0.1:5176`） |
| `pnpm build`         | 构建组件库与文档站全部产物                                        |
| `pnpm build:ui`      | 仅构建 `packages/ui` 组件库                                       |
| `pnpm typecheck`     | 构建组件库并递归执行 `vue-tsc` 类型检查                           |
| `pnpm test`          | 构建组件库并运行 Vitest 单元测试                                  |
| `pnpm lint`          | 递归运行 ESLint 检查                                              |
| `pnpm format`        | Prettier 自动格式化                                               |
| `pnpm format:check`  | Prettier 格式校验                                                 |
| `pnpm icons:promote` | 将远程验证通过的 SVG 图标转正为内置静态图标                       |

## 提交规范与发版流程

- 提交信息遵循 Conventional Commits，并由 `commitlint` 在 `commit-msg` 钩子自动校验。
- 发版由 [`.github/workflows/publish.yml`](./.github/workflows/publish.yml) 基于 npm Trusted Publishing（OIDC）自动执行：推送与 `packages/ui/package.json` 版本一致的 `v*` 标签后，自动完成全量检查、npm 发布，并提取 [`packages/ui/CHANGELOG.md`](./packages/ui/CHANGELOG.md) 对应章节创建 GitHub Release。

```bash
# 更新 packages/ui/package.json 与 packages/ui/CHANGELOG.md 并合入 main 后打标推送
git tag -a v1.1.5 -m "发布 vork-ui 1.1.5"
git push origin main && git push origin v1.1.5
```

## 关联项目

- `vork-admin`、`vork-blog`、`vork-tool`、`vork-space`、`motionsvg-studio`：均直接消费 npm 上的 `vork-ui`

## License

[MIT](./LICENSE)
