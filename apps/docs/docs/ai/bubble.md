<script setup lang="ts">
import AiBubbleDemo from '../.vitepress/demos/AiBubbleDemo.vue'
</script>

# VAiBubble 对话气泡

AI 对话消息气泡，默认采用安全纯文本渲染（避免隐式 `v-html` 风险），并通过 `#default` 插槽开放给业务侧集成自定义 Markdown 渲染器。

## 在线演示

<demo-box title="角色对齐、流式光标、异常提示与底部操作栏">
  <ai-bubble-demo />
  <template #code>

```vue
<template>
  <v-ai-bubble role="user" content="请说明 VAppShell 的默认折叠模式。" timestamp="15:20" />

  <v-ai-bubble role="assistant" content="正在生成回答" status="streaming">
    <template #footer>
      <v-ai-action-bar copy-text="..." :tokens="86" />
    </template>
  </v-ai-bubble>
</template>
```

  </template>
</demo-box>

## Props

| 属性         | 类型                                                          | 默认值        | 说明                                                                   |
| ------------ | ------------------------------------------------------------- | ------------- | ---------------------------------------------------------------------- |
| `role`       | `'user' \| 'assistant' \| 'system' \| 'tool'`                 | `'assistant'` | 消息角色（决定默认头像、名称与表面配色）                               |
| `content`    | `string`                                                      | `''`          | 纯文本正文（未传 `#default` 插槽时渲染）                               |
| `name`       | `string`                                                      | —             | 自定义发送者名称                                                       |
| `avatarIcon` | `string`                                                      | —             | 自定义头像图标名                                                       |
| `timestamp`  | `string`                                                      | —             | 头部时间戳文本                                                         |
| `status`     | `'idle' \| 'streaming' \| 'done' \| 'error' \| 'interrupted'` | `'done'`      | 生成状态（`streaming` 显示光标，`error` / `interrupted` 显示状态横幅） |
| `errorText`  | `string`                                                      | —             | `status="error"` 时的错误信息                                          |
| `align`      | `'auto' \| 'left' \| 'right'`                                 | `'auto'`      | 气泡对齐方式；`auto` 时 `user` 靠右，其余靠左                          |
| `maxWidth`   | `string`                                                      | `'100%'`      | 气泡内容容器最大宽度                                                   |

## Slots

| 插槽      | 说明                                                                        |
| --------- | --------------------------------------------------------------------------- |
| `avatar`  | 自定义头像区域                                                              |
| `header`  | 自定义名称与时间戳头部                                                      |
| `default` | 自定义正文内容（如传入 Markdown 渲染组件、`VAiThinking`、`VAiToolCall` 等） |
| `footer`  | 气泡下方扩展栏（通常放置 `VAiActionBar`）                                   |
