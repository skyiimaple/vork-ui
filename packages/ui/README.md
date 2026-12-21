# vork-ui

Zero-dependency Vue 3 UI component library, Warm Studio × Obsidian dual-theme design tokens (`--vk-*`), crosshair-collapsible application shell (`VAppShell`), and built-in static & animated SVG icon system.

Current version: **1.1.0**. See [CHANGELOG.md](./CHANGELOG.md).

Publishing is automated from the monorepo with npm trusted publishing: configure the GitHub Actions trusted publisher on npmjs.com, then push a version tag such as `v1.1.0`. See the root [README](../../README.md#发布到-npm).

## Installation

```bash
pnpm add vork-ui
# or
npm install vork-ui
```

Requires `vue >= 3.5.0`. `vork-ui` ships zero third-party UI or icon runtime dependencies.

Documentation and live demos: <https://ui.vorkweb.cn>.

## Quick Start

Import the component stylesheet in your application entry (`main.ts`):

```ts
import { createApp } from 'vue'
import 'vork-ui/style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

If you only need the CSS custom property tokens:

```ts
import 'vork-ui/tokens.css'
```

Use components cleanly with tree-shakable named imports:

```vue
<script setup lang="ts">
import { VAppShell, VSidebar, VTopbar, VThemeToggle, VButton, VIcon } from 'vork-ui'
</script>

<template>
  <v-app-shell collapse-mode="hidden" storage-key="app:sidebar">
    <template #sidebar>
      <v-sidebar>
        <template #brand>
          <v-icon name="brand-vork" :size="24" />
          <span>My Workspace</span>
        </template>
        <!-- navigation links -->
      </v-sidebar>
    </template>

    <template #topbar>
      <v-topbar>
        <template #right>
          <v-theme-toggle />
          <v-button variant="primary" icon="plus">新建</v-button>
        </template>
      </v-topbar>
    </template>

    <router-view />
  </v-app-shell>
</template>
```

## Highlights

### 1. Crosshair-Intersection Collapse Layout (`VAppShell`)

- Places an interactive circular toggle handle at the intersection of the `54px` header divider and the sidebar divider.
- Defaults to `collapseMode="hidden"` (`224px ↔ 0px` full left hide) with a persistent floating reopen trigger when collapsed and `⌘B` / `Ctrl+B` keyboard shortcut support.
- Also supports `collapseMode="rail"` (`224px ↔ 64px` icon rail) and responsive mobile drawer mode.

### 2. Dual-Theme Token System (`Warm Studio` × `Obsidian`)

- **Light (`Warm Studio`)**: Warm linen canvas (`#f7f5f2`), crisp surface cards (`#ffffff`), muted warm rail (`#efece6`), amber-orange primary accent (`#f97316`).
- **Dark (`Obsidian`)**: Deep obsidian canvas (`#0d1117`), elevated surface (`#161b22`), crisp accent (`#fb923c`).
- Controlled via `useTheme()` composable and `[data-theme="dark"]` / `.dark` on `document.documentElement`.

### 3. Zero-Dependency SVG Icon & Motion System (`VIcon`, `VMotionSvg`, `registerIcons`)

- Ships **165+ built-in static icons** rendered as safe pure Vue virtual DOM nodes (`STATIC_ICONS`) plus **14 built-in animated SVGs** (`brand-vork`, `loading-orbit`, `ai-spark`, `ai-thinking`, `ai-typing`, `ai-voice-wave`, `ai-tool-run`, `ai-search-scan`, `ai-stream-flow`, `status-pulse`, `sync-flow`, `check-draw`, `alert-beacon`, `upload-beam`).
- Supports runtime custom SVG registration via `registerIcons({ 'my-icon': '<svg ...>...</svg>' })` or `vork-ui/icons` subpath.
- `<VMotionSvg>` sanitizes custom animated `.svg` markup against an element/attribute whitelist and scopes `<defs>` IDs & `@keyframes` names per instance so multiple SVGs on the same page never collide.

### 4. Component Catalog (50 Components + 4 Composables)

- **Layout**: `VAppShell`, `VSidebar`, `VTopbar`
- **Icons & Motion**: `VIcon`, `VMotionSvg`
- **Theme & Navigation**: `VThemeToggle`, `VSegmented`, `VTabs`, `VFilterPills`, `VCollapsible`, `VPagination`, `VTree`
- **Form Controls**: `VButton`, `VIconButton`, `VInput`, `VTextarea`, `VSelect`, `VCheckbox`, `VSwitch`, `VFormField`, `VFileDropzone`
- **Data Display**: `VCard`, `VBadge`, `VTag`, `VStatCard`, `VProgressBar`, `VDataTable`, `VCodeBlock`, `VEmptyState`, `VSkeleton`, `VTextClamp`
- **Overlays & Feedback**: `VModal`, `VConfirmDialog`, `VDrawer`, `VPopover`, `VDropdown`, `VCommandPalette`, `VTooltip`, `VToastHost`
- **AI & Agent**: `VAiBubble`, `VAiThinking`, `VAiToolCall`, `VAiSources`, `VAiApprovalCard`, `VAiComposer`, `VAiPrompts`, `VAiConversations`, `VAiModelPicker`, `VAiModelSettings`, `VAiActionBar`
- **Composables**: `useTheme`, `useToast`, `useConfirm`, `useAiStream` (`parseSseLines`)
