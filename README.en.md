<div align="center">

# vork-ui

Zero-dependency Vue 3 UI component library · Warm Studio × Obsidian themes

[![npm version](https://img.shields.io/npm/v/vork-ui?color=f97316)](https://www.npmjs.com/package/vork-ui) [![npm downloads](https://img.shields.io/npm/dm/vork-ui?color=f97316)](https://www.npmjs.com/package/vork-ui) [![license](https://img.shields.io/npm/l/vork-ui)](./LICENSE)

[Docs](https://ui.vorkweb.cn) · [Quick Start](#quick-start) · [Changelog](./packages/ui/CHANGELOG.md) · [简体中文](./README.md) | **English**

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshots/preview-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshots/preview-light.png" />
  <img alt="vork-ui preview (Warm Studio light / Obsidian dark)" src="./docs/screenshots/preview-light.png" width="100%" />
</picture>

<sub>Automatically switches between Warm Studio (light) and Obsidian (dark) based on your GitHub appearance</sub>

</div>

<br />

## Highlights

- **Zero Third-Party Runtime Dependencies**: Only requires `vue >= 3.5.0` as a peer dependency — lightweight and fully tree-shakable.
- **Warm Studio × Obsidian Dual Themes**: Powered by `--vk-*` CSS custom properties and `useTheme()`, built for admin consoles, blogs, developer tools, and collaborative workspaces.
- **60 Components + 6 Composables**: Covers the crosshair-collapsible app shell (`VAppShell`), forms, virtualized data tables, overlays & feedback (`VMessageHost`, `VToastHost`, `VContextMenu`), workspace primitives (`VAvatar`, `VBreadcrumb`), and 11 AI / Agent components.
- **Built-in & Remote SVG Icon System**: Ships 165 static icons and 14 animated SVGs with XSS allowlist sanitization, scoped keyframes/IDs, and `loadRemoteIcons()` with `localStorage` caching and ETag revalidation.

## Quick Start

```bash
pnpm add vork-ui
```

Import styles in your entry file (`main.ts`):

```ts
import { createApp } from 'vue'
import 'vork-ui/style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

Use components on demand:

```vue
<script setup lang="ts">
import { VButton, useMessage } from 'vork-ui'

const message = useMessage()
</script>

<template>
  <v-button variant="primary" @click="message.success('Ready')">Get Started</v-button>
</template>
```

> Visit <https://ui.vorkweb.cn> or [`packages/ui/README.md`](./packages/ui/README.md) for full component APIs and live demos. Requirements: Node.js `>= 22.12.0` / pnpm `10.33.3` / Vue `>= 3.5.0`.

## Architecture & Workspace Layout

<details>
<summary>View architecture diagram and monorepo layout</summary>

<br />

![vork-ui architecture](./docs/architecture.svg)

| Directory     | Package        | Responsibility                                                   |
| ------------- | -------------- | ---------------------------------------------------------------- |
| `packages/ui` | `vork-ui`      | Component source, CSS tokens, icon system, and npm build output  |
| `apps/docs`   | `vork-ui-docs` | VitePress documentation site and demos (<https://ui.vorkweb.cn>) |

</details>

<details>
<summary>Development scripts & release workflow</summary>

<br />

The docs app consumes `packages/ui/dist`; run `pnpm build:ui` after editing components.

| Command              | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `pnpm dev`           | Build `vork-ui` and start the VitePress dev server (`http://127.0.0.1:5176`) |
| `pnpm build`         | Build all workspace packages (library + docs)                                |
| `pnpm build:ui`      | Build `packages/ui` only                                                     |
| `pnpm typecheck`     | Build library and run `vue-tsc` across packages                              |
| `pnpm test`          | Build library and run Vitest unit tests                                      |
| `pnpm lint`          | Run ESLint across workspace packages                                         |
| `pnpm format`        | Format files with Prettier                                                   |
| `pnpm format:check`  | Verify Prettier formatting                                                   |
| `pnpm icons:promote` | Promote verified remote SVG icons into built-in static icons                 |

Publishing is automated via [`.github/workflows/publish.yml`](./.github/workflows/publish.yml) using npm Trusted Publishing (OIDC). Pushing a `v*` tag matching `packages/ui/package.json` runs lint, format check, typecheck, unit tests, build, npm publish, and creates a GitHub Release from [`packages/ui/CHANGELOG.md`](./packages/ui/CHANGELOG.md).

```bash
git tag -a v1.1.5 -m "Release vork-ui 1.1.5"
git push origin main && git push origin v1.1.5
```

</details>

## Used By

- `vork-admin` · `vork-blog` · `vork-tool` · `vork-space` · `motionsvg-studio`

## License

[MIT](./LICENSE)
