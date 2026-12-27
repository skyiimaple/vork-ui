<script setup lang="ts">
import MotionSvgDemo from '../.vitepress/demos/MotionSvgDemo.vue'
</script>

# 图标与动效 SVG

`vork-ui` 内置零依赖的 SVG 图标与动效系统，包含 **165 个静态图标**（纯 Vue VNode 渲染）与 **14 个内置动效 SVG**（含 7 个 AI 专属动效图标），并提供运行时自定义注册与 XSS 安全消毒能力。

## 全部内置图标

点击任意图标瓷砖即可复制对应的组件调用代码，可通过「AI 专属」快速筛选对话、语音、Agent 工具与流式动效图标：

<icon-gallery />

## AI 动效图标速览

| 动效名称         | 适用场景                       | 配套组件                            |
| ---------------- | ------------------------------ | ----------------------------------- |
| `ai-spark`       | AI 助手标识 / 智慧触发入口     | `VAiBubble`、`VAiModelPicker`       |
| `ai-thinking`    | 深度思考 / 推理链脉冲          | `VAiThinking` (`status="thinking"`) |
| `ai-typing`      | 等待首字响应（TTFT）/ 正在输入 | `VAiBubble`                         |
| `ai-voice-wave`  | 实时语音输入 / 声波监听        | `VAiComposer` 语音工具栏            |
| `ai-tool-run`    | Agent / MCP 工具执行中         | `VAiToolCall` (`status="running"`)  |
| `ai-search-scan` | 联网检索 / RAG 知识库扫描      | `VAiSources`                        |
| `ai-stream-flow` | SSE 流式通道传输               | `useAiStream`                       |

## VIcon 静态与动态图标

`VIcon` 会按以下优先级解析 `name`：

1. 通过 `registerIcons()` 注册的自定义图标；
2. 内置动效图标（`MOTION_ICONS`）；
3. 别名映射与内置静态图标（`STATIC_ICONS`）。

### VIcon Props

| 属性          | 类型                  | 默认值   | 说明                                                                             |
| ------------- | --------------------- | -------- | -------------------------------------------------------------------------------- |
| `name`        | `IconName` (`string`) | **必填** | 静态、动效或自定义注册的图标名称                                                 |
| `size`        | `number \| string`    | `16`     | 图标宽高；传入数字时自动拼接 `px`                                                |
| `strokeWidth` | `number \| string`    | `1.75`   | 静态图标描边宽度                                                                 |
| `label`       | `string`              | `''`     | 无障碍标签；非空时设置 `role="img"` 与 `aria-label`，否则为 `aria-hidden="true"` |

## VMotionSvg 动效 SVG 容器

<demo-box title="VMotionSvg 安全消毒、作用域隔离与运行时图标注册" description="故意注入的 <script> 标签会被自动剥离，且多实例渲染时 #beamGrad 与 @keyframes 互不冲突。">
  <motion-svg-demo />
  <template #code>

```vue
<script setup lang="ts">
import { VMotionSvg, VIcon, registerIcons } from 'vork-ui'

registerIcons({
  'my-hexagon': [
    ['polygon', { points: '12 2 21 7 21 17 12 22 3 17 3 7 12 2' }],
    ['circle', { cx: '12', cy: '12', r: '3' }],
  ],
})
</script>

<template>
  <v-motion-svg name="brand-vork" :width="40" :height="40" />
  <v-icon name="my-hexagon" :size="24" />
</template>
```

  </template>
</demo-box>

### VMotionSvg Props & Slots

| 属性     | 类型                                | 默认值   | 说明                                                   |
| -------- | ----------------------------------- | -------- | ------------------------------------------------------ |
| `name`   | `string`                            | —        | 内置动效名或自定义注册的 SVG 标记名称                  |
| `markup` | `string`                            | —        | 直接传入原始 SVG 字符串（优先级最高）                  |
| `code`   | `string`                            | —        | 远程资产编码；配合 `loader` 异步拉取或回退为注册表查找 |
| `loader` | `(code: string) => Promise<string>` | —        | 异步加载 SVG 字符串的回调                              |
| `width`  | `number \| string`                  | `'100%'` | 外层容器宽度                                           |
| `height` | `number \| string`                  | `'auto'` | 外层容器高度                                           |
| `label`  | `string`                            | —        | 无障碍描述文本                                         |

| 插槽      | 作用域参数          | 说明                          |
| --------- | ------------------- | ----------------------------- |
| `loading` | —                   | 异步 `loader` 请求过程中展示  |
| `error`   | `{ error: string }` | `loader` 抛出异常时展示       |
| `empty`   | —                   | 未提供有效 SVG 内容时兜底展示 |

## 自定义注册与安全消毒

```ts
import {
  registerIcons,
  unregisterIcon,
  clearRegisteredIcons,
  hasIcon,
  resolveIcon,
  loadRemoteIcons,
  sanitizeSvgMarkup,
} from 'vork-ui/icons'
```

- `registerIcons(entries)`：批量注册纯 VNode 数组（`readonly SvgNode[]`）或完整 `<svg>...</svg>` 字符串。
- `unregisterIcon(name)` / `clearRegisteredIcons()`：卸载单个或清空全部自定义注册图标。
- `hasIcon(name)` / `resolveIcon(name)`：检查或解析图标定义。
- `loadRemoteIcons(endpoint, options?)`：从远程图标清单接口（例如 `vork-server` 的 `/api/v1/files/icons/manifest`）拉取 SVG 图标并自动注册到运行时图标表。默认启用 `localStorage` 缓存（优先立即注册缓存内容，再携带 `If-None-Match` ETag 静默校验 `304`），支持 `headers`、`cacheKey`（传 `false` 关闭缓存）、`kind`（`'static' | 'motion'`）与自定义 `fetch`。
- `sanitizeSvgMarkup(raw, { scopeId })`：
  - 基于白名单移除 `<script>`、`<iframe>`、`<foreignObject>`、`on*` 事件属性与 `javascript:` / 非安全 `data:` URL；
  - 将 `<defs>` 内元素 `id` 改写为 `${scopeId}__${id}` 并同步更新 `url(#id)`、`href="#id"` 引用；
  - 将 `@keyframes` 名称与 `animation` / `animation-name` 属性按实例作用域隔离，避免同页多个动效 SVG 互相覆盖。
