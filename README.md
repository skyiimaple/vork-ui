# vork-ui

零依赖的 Vue 3 组件库：亮暗双主题设计令牌、可折叠应用壳层、AI 对话组件，内置静态与动效 SVG 图标。

![vork-ui 架构图](./docs/architecture.svg)

- 文档与在线演示：<https://ui.vorkweb.cn>
- npm 包：[`vork-ui`](https://www.npmjs.com/package/vork-ui)
- 使用说明：[`packages/ui/README.md`](./packages/ui/README.md)

```bash
pnpm add vork-ui
```

## 仓库结构

| 目录          | 说明                                             |
| ------------- | ------------------------------------------------ |
| `packages/ui` | 组件库源码，发布到 npm 的 `vork-ui`              |
| `apps/docs`   | VitePress 文档站，部署到 <https://ui.vorkweb.cn> |

## 本地开发

需要 Node.js `>= 22.12.0` 与 pnpm `10.33.3`。

```bash
pnpm install
pnpm dev          # 构建组件库并启动文档站，默认 http://127.0.0.1:5176
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm build        # 构建组件库与文档站
```

文档站引用的是组件库的构建产物（`packages/ui/dist`），修改组件后需要重新执行 `pnpm build:ui`。

## 提交规范

提交信息遵循 [Conventional Commits](https://www.conventionalcommits.org/)，由 commitlint 在 `commit-msg` 钩子中校验。

## License

[MIT](./LICENSE)
