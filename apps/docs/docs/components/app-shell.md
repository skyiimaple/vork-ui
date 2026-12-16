<script setup lang="ts">
import AppShellDemo from '../.vitepress/demos/AppShellDemo.vue'
</script>

# VAppShell 应用壳层

`VAppShell` 是 `vork-ui` 的核心工作台壳层组件，在 `topbarHeight`（默认 `54px`）与侧栏分隔线的十字交点处放置交互式圆形折叠按钮，支持 `hidden`（`224px ↔ 0px` 完全隐藏）与 `rail`（`224px ↔ 64px` 图标轨）两种折叠模式，内置 `⌘B` / `Ctrl+B` 快捷键、本地持久化及移动端抽屉模式。

## 在线演示

<demo-box title="十字交点折叠与双模式切换" description="可切换 hidden / rail 模式，并点击十字交点处的圆形按钮观察过渡效果。" :padded="false">
  <div style="padding: 16px">
    <app-shell-demo />
  </div>
  <template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VAppShell, VSidebar, VTopbar } from 'vork-ui'

const collapsed = ref(false)
</script>

<template>
  <v-app-shell v-model:collapsed="collapsed" collapse-mode="hidden" storage-key="app:sidebar">
    <template #sidebar="{ collapsed: isCollapsed }">
      <v-sidebar :collapsed="isCollapsed">...</v-sidebar>
    </template>
    <template #topbar="{ openMobile }">
      <v-topbar>...</v-topbar>
    </template>
    <main>主工作区</main>
  </v-app-shell>
</template>
```

  </template>
</demo-box>

## Props

| 属性               | 类型                   | 默认值      | 说明                                                     |
| ------------------ | ---------------------- | ----------- | -------------------------------------------------------- |
| `collapsed`        | `boolean \| undefined` | `undefined` | 受控侧栏折叠状态（支持 `v-model:collapsed`）             |
| `defaultCollapsed` | `boolean`              | `false`     | 非受控模式下的初始折叠状态                               |
| `collapseMode`     | `'hidden' \| 'rail'`   | `'hidden'`  | 折叠模式：`hidden` 完全隐藏为 `0px`，`rail` 收窄为图标轨 |
| `storageKey`       | `string`               | —           | 传入后自动将折叠状态持久化到 `localStorage`              |
| `sidebarWidth`     | `number`               | `224`       | 侧栏展开宽度（px）                                       |
| `railWidth`        | `number`               | `64`        | `rail` 模式折叠宽度（px）                                |
| `topbarHeight`     | `number`               | `54`        | 顶栏高度，同时决定十字交点按钮的纵坐标（px）             |
| `enableShortcut`   | `boolean`              | `true`      | 是否响应全局 `⌘B` / `Ctrl+B` 快捷键                      |
| `mobileOpen`       | `boolean \| undefined` | `undefined` | 受控移动端抽屉开关状态（支持 `v-model:mobileOpen`）      |

## Events

| 事件名              | 参数               | 说明                     |
| ------------------- | ------------------ | ------------------------ |
| `update:collapsed`  | `(value: boolean)` | 侧栏折叠状态变化时触发   |
| `update:mobileOpen` | `(value: boolean)` | 移动端抽屉开关变化时触发 |

## Slots

| 插槽      | 作用域参数                                                                     | 说明                       |
| --------- | ------------------------------------------------------------------------------ | -------------------------- |
| `default` | `{ collapsed: boolean; toggleCollapsed: () => void }`                          | 主内容区域                 |
| `sidebar` | `{ collapsed: boolean; collapseMode: CollapseMode; closeMobile?: () => void }` | 左侧栏与移动端抽屉共用内容 |
| `topbar`  | `{ collapsed: boolean; toggleCollapsed: () => void; openMobile: () => void }`  | 顶部导航栏                 |

## Expose

通过模板 `ref` 可访问：`isCollapsed`、`toggleCollapsed`、`setCollapsed`、`isMobileOpen`、`setMobileOpen`。
