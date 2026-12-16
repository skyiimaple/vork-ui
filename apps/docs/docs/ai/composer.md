<script setup lang="ts">
import AiComposerDemo from '../.vitepress/demos/AiComposerDemo.vue'
</script>

# VAiComposer 输入发送器

专为 AI 对话打造的多行输入器，支持 `Enter` 发送 / `Shift + Enter` 换行、中文输入法（IME）组字防误触、附件/上下文胶囊展示、流式生成时自动切换「停止」按钮及左右工具栏插槽。

## 在线演示

<demo-box title="输入、附件管理、发送与停止生成切换">
  <ai-composer-demo />
  <template #code>

```vue
<template>
  <v-ai-composer
    v-model="text"
    :streaming="streaming"
    :attachments="attachments"
    @submit="onSubmit"
    @stop="onStop"
    @remove-attachment="onRemove"
  >
    <template #toolbar-left>
      <v-button size="sm" variant="ghost" icon="paperclip">附加上下文</v-button>
    </template>
  </v-ai-composer>
</template>
```

  </template>
</demo-box>

## Props

| 属性               | 类型                       | 默认值                                        | 说明                                     |
| ------------------ | -------------------------- | --------------------------------------------- | ---------------------------------------- |
| `modelValue`       | `string`                   | `''`                                          | 输入文本（支持 `v-model`）               |
| `placeholder`      | `string`                   | `'输入问题，Enter 发送，Shift + Enter 换行…'` | 占位文案                                 |
| `streaming`        | `boolean`                  | `false`                                       | 为 `true` 时将发送按钮切换为红色停止按钮 |
| `disabled`         | `boolean`                  | `false`                                       | 是否禁用输入与提交                       |
| `maxlength`        | `number`                   | —                                             | 设置后显示字符限制与右下角计数           |
| `rows`             | `number`                   | `2`                                           | 文本域初始行数                           |
| `submitOnEnter`    | `boolean`                  | `true`                                        | 是否允许按下 `Enter` 直接提交            |
| `allowEmptySubmit` | `boolean`                  | `false`                                       | 是否允许空文本与无附件时提交             |
| `attachments`      | `readonly VAiAttachment[]` | `[]`                                          | 上下文或文件胶囊列表                     |
| `sendLabel`        | `string`                   | `'发送'`                                      | 发送按钮文案                             |
| `stopLabel`        | `string`                   | `'停止'`                                      | 停止按钮文案                             |

## Events, Slots & Types

- **Events**: `update:modelValue: [value: string]`、`submit: [value: string]`、`stop: []`、`removeAttachment: [id: string]`
- **Slots**: `header`、`toolbar-left`、`toolbar-right`

```ts
export interface VAiAttachment {
  id: string
  name: string
  meta?: string
  icon?: string
}
```
