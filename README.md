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

## 发布到 npm

`packages/ui` 通过 [`.github/workflows/publish.yml`](./.github/workflows/publish.yml) 发布。只有推送版本 tag（例如 `v1.1.0`）才会触发，日常 `main` 推送不会发布。

发布前会校验 tag 与 `packages/ui/package.json` 的版本一致，并依次执行 `lint`、`format:check`、`typecheck`、`test`、`build`。若该版本已在 npm 上，workflow 会跳过发布并在日志与 Step Summary 中说明。

### 配置 `NPM_TOKEN`

1. 在 npm 创建具备 `vork-ui` 发布权限的 Automation token（或 Granular Access Token，权限覆盖该包的读写）。
2. 打开 GitHub 仓库 **Settings → Secrets and variables → Actions**。
3. 新增 repository secret，名称必须为 `NPM_TOKEN`，值为上述 token。
4. 保持仓库对 GitHub Actions 开放 OIDC：发布 job 需要 `id-token: write` 以生成 npm provenance。无需把 token 写进代码或 workflow 文件。

### 发布 1.1.0

1. 确认 `packages/ui/package.json` 的 `version` 为 `1.1.0`，且 `NPM_TOKEN` 已配置。
2. 在准备发布的提交上创建并推送 tag：

```bash
git checkout main
git pull origin main
git tag v1.1.0
git push origin v1.1.0
```

3. 在 Actions 中查看 **Publish vork-ui to npm**。成功后可在 <https://www.npmjs.com/package/vork-ui> 看到 `1.1.0`。

## License

[MIT](./LICENSE)
