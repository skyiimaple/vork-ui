# vork-ui

[![npm version](https://img.shields.io/npm/v/vork-ui?color=f97316)](https://www.npmjs.com/package/vork-ui)
[![npm downloads](https://img.shields.io/npm/dm/vork-ui?color=f97316)](https://www.npmjs.com/package/vork-ui)
[![license](https://img.shields.io/npm/l/vork-ui)](./LICENSE)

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

`packages/ui` 通过 [`.github/workflows/publish.yml`](./.github/workflows/publish.yml) 发布。只有推送版本 tag（例如 `v1.1.0`）才会触发，日常 `main` 推送不会发布。发布使用 npm trusted publishing（OIDC），不需要 `NPM_TOKEN` 之类的长期 secret。

发布前会校验 tag 与 `packages/ui/package.json` 的版本一致，并依次执行 `lint`、`format:check`、`typecheck`、`test`、`build`。若该版本已在 npm 上，workflow 会跳过 npm 发布并在日志与 Step Summary 中说明。发布完成后会自动读取 `packages/ui/CHANGELOG.md` 对应版本说明创建 GitHub Release（若未匹配则自动生成 Release Notes）。通过 trusted publishing 发布时，npm 会自动生成 provenance。

### 一次性配置 trusted publisher

`vork-ui` 已经在 npm 上，因此可以直接添加 trusted publisher：

1. 用有 `vork-ui` 维护权限的账号登录 [npmjs.com](https://www.npmjs.com/)。
2. 打开包页面 **vork-ui → Settings → Trusted Publisher**。
3. 选择 **GitHub Actions**，填写：
   - Organization or user: `skyiimaple`
   - Repository: `vork-ui`
   - Workflow filename: `publish.yml`（只填文件名，必须带 `.yml`）
   - Environment name: 留空
4. 在 Allowed actions 中勾选允许直接 **`npm publish`**。2026-09-03 之后新建的配置默认只允许 `npm stage publish`；本仓库 workflow 使用的是 `npm publish --access public`。
5. 保存。配置后需在 2 天内完成第一次成功发布，否则该 trusted publisher 会过期，需要删掉后重建。
6. 建议随后在 **Settings → Publishing access** 选择 “Require two-factor authentication and disallow tokens”，并撤销不再使用的 automation token。

Workflow 权限为 `contents: write`（用于自动创建 GitHub Release）与 `id-token: write`（用于向 GitHub 申请 OIDC token）。

### 发布新版本

1. 修改 `packages/ui/package.json` 的 `version`（以及 changelog 等版本说明）。
2. 合并到 `main`。
3. 在合并后的提交上打与版本号一致的 tag 并推送。以 `1.1.0` 为例：

```bash
git checkout main
git pull origin main
git tag v1.1.0
git push origin v1.1.0
```

4. 在 Actions 中查看 **Publish vork-ui to npm**。成功后可在 <https://www.npmjs.com/package/vork-ui> 看到对应版本。

## License

[MIT](./LICENSE)
