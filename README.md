<div align="center">

# vork-ui

零第三方运行时依赖的 Vue 3 UI 组件库 · Warm Studio × Obsidian 双主题

[![npm version](https://img.shields.io/npm/v/vork-ui?color=f97316)](https://www.npmjs.com/package/vork-ui) [![npm downloads](https://img.shields.io/npm/dm/vork-ui?color=f97316)](https://www.npmjs.com/package/vork-ui) [![license](https://img.shields.io/npm/l/vork-ui)](./LICENSE)

[在线文档](https://ui.vorkweb.cn) · [快速上手](#快速上手) · [更新日志](./packages/ui/CHANGELOG.md) · **简体中文** | [English](./README.en.md)

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshots/preview-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshots/preview-light.png" />
  <img alt="vork-ui 组件库预览（亮色 Warm Studio / 暗色 Obsidian）" src="./docs/screenshots/preview-light.png" width="100%" />
</picture>

<sub>自动随 GitHub 外观切换亮色（Warm Studio）与暗色（Obsidian）主题预览</sub>

</div>

<br />

## 核心特性

- **零第三方运行时依赖**：仅声明 `vue >= 3.5.0` peerDependency，包体轻量且支持 Tree-shaking 按需引入。
- **Warm Studio × Obsidian 双主题**：基于 `--vk-*` CSS 变量与 `useTheme()` 一键切换亮暗主题，统一适配管理后台、博客、工具站与协同工作台。
- **60 个组件 + 6 个组合式函数**：覆盖可折叠应用壳层（`VAppShell`）、表单、虚拟滚动数据表格、浮层反馈（`VMessageHost` / `VToastHost` / `VContextMenu`）、工作区基础组件与 11 个 AI / Agent 专属组件。
- **安全 SVG 与远程图标体系**：内置 165 个静态图标与 14 个动效 SVG，内置 XSS 白名单消毒、作用域隔离，以及 `loadRemoteIcons()` 远程清单加载（`localStorage` 缓存 + ETag 校验）。

## 快速上手

```bash
pnpm add vork-ui
```

在入口文件（`main.ts`）引入样式：

```ts
import { createApp } from 'vue'
import 'vork-ui/style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

在组件中按需使用：

```vue
<script setup lang="ts">
import { VButton, useMessage } from 'vork-ui'

const message = useMessage()
</script>

<template>
  <v-button variant="primary" @click="message.success('准备就绪')">开始使用</v-button>
</template>
```

> 完整组件 API 与在线交互演示请访问 <https://ui.vorkweb.cn> 或查看 [`packages/ui/README.md`](./packages/ui/README.md)。运行要求：Node.js `>= 22.12.0` / pnpm `10.33.3` / Vue `>= 3.5.0`。

## 架构与仓库结构

<details>
<summary>查看架构图与 Monorepo 目录结构</summary>

<br />

![vork-ui 架构图](./docs/architecture.svg)

| 目录          | 包名           | 职责                                                             |
| ------------- | -------------- | ---------------------------------------------------------------- |
| `packages/ui` | `vork-ui`      | 组件库源码、样式令牌、图标体系与构建产物（发布至 npm）           |
| `apps/docs`   | `vork-ui-docs` | VitePress 中文文档站与交互演示（部署至 <https://ui.vorkweb.cn>） |

</details>

<details>
<summary>本地开发、常用脚本与发版流程</summary>

<br />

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

- **提交规范**：遵循 Conventional Commits，由 `commitlint` 在 `commit-msg` 钩子自动校验。
- **自动发版**：[`.github/workflows/publish.yml`](./.github/workflows/publish.yml) 基于 npm Trusted Publishing（OIDC）自动运行。推送与 `packages/ui/package.json` 版本一致的 `v*` 标签后，自动执行检查、npm 发布，并从 [`packages/ui/CHANGELOG.md`](./packages/ui/CHANGELOG.md) 提取对应说明创建 GitHub Release。

```bash
# 更新 packages/ui/package.json 与 packages/ui/CHANGELOG.md 并合入 main 后打标推送
git tag -a v1.1.5 -m "发布 vork-ui 1.1.5"
git push origin main && git push origin v1.1.5
```

</details>

## 关联项目

- `vork-admin` · `vork-blog` · `vork-tool` · `vork-space` · `motionsvg-studio`

## License

[MIT](./LICENSE)
