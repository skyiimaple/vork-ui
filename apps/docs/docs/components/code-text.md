<script setup lang="ts">
import CodeTextDemo from '../.vitepress/demos/CodeTextDemo.vue'
</script>

# VCodeBlock & VTextClamp

`VCodeBlock` 提供带语言标识、标题栏与剪贴板一键复制的代码展示块；`VTextClamp` 用于长文本行数截断、展开收起（`inline` / `fade` / `popover`）及快速复制。

## 在线演示

<demo-box title="代码块复制与多行文本折叠">
  <code-text-demo />
  <template #code>

```vue
<template>
  <v-code-block :code="code" language="ts" title="src/notify.ts" copyable />
  <v-text-clamp :text="longText" :lines="2" mode="inline" copyable />
</template>
```

  </template>
</demo-box>

## VCodeBlock Props

| 属性        | 类型      | 默认值   | 说明                                   |
| ----------- | --------- | -------- | -------------------------------------- |
| `code`      | `string`  | **必填** | 代码文本内容                           |
| `language`  | `string`  | `'text'` | 语言标识文案                           |
| `title`     | `string`  | —        | 头部文件名或标题                       |
| `copyable`  | `boolean` | `true`   | 是否显示复制按钮                       |
| `maxHeight` | `string`  | —        | 限制代码区最大滚动高度（如 `'320px'`） |

## VTextClamp Props & Events

| 属性           | 类型                                  | 默认值      | 说明                                  |
| -------------- | ------------------------------------- | ----------- | ------------------------------------- |
| `text`         | `string`                              | **必填**    | 原始文本内容                          |
| `lines`        | `number`                              | `3`         | 折叠状态下保留的最大行数              |
| `mode`         | `'inline' \| 'fade' \| 'popover'`     | `'inline'`  | 展开交互模式                          |
| `expanded`     | `boolean \| undefined`                | `undefined` | 受控展开态（支持 `v-model:expanded`） |
| `collapsible`  | `boolean`                             | `true`      | 展开后是否允许再次收起                |
| `fadeBg`       | `'surface' \| 'canvas' \| 'elevated'` | `'surface'` | `fade` 模式渐变遮罩底色令牌           |
| `expandText`   | `string`                              | `'展开'`    | 展开按钮文案                          |
| `collapseText` | `string`                              | `'收起'`    | 收起按钮文案                          |
| `copyable`     | `boolean`                             | `true`      | 是否显示一键复制按钮                  |

- **Events**: `update:expanded: [value: boolean]`
