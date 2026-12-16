<script setup lang="ts">
import AiActionBarDemo from '../.vitepress/demos/AiActionBarDemo.vue'
</script>

# VAiActionBar 消息操作栏

通常放置于 `VAiBubble` 的 `#footer` 插槽中，集成复制（自动写入剪贴板并展示已复制状态）、重新生成、点赞/点踩反馈以及模型名称 / Token 消耗 / 耗时元数据展示。

## 在线演示

<demo-box title="复制、重新生成、反馈切换与元数据">
  <ai-action-bar-demo />
  <template #code>

```vue
<template>
  <v-ai-action-bar
    v-model:feedback="feedback"
    :copy-text="replyText"
    :tokens="428"
    :duration-ms="1120"
    model="claude-3-7-sonnet"
    @regenerate="onRegenerate"
  />
</template>
```

  </template>
</demo-box>

## Props, Events & Slots

| 属性             | 类型                     | 默认值 | 说明                                                  |
| ---------------- | ------------------------ | ------ | ----------------------------------------------------- |
| `copyText`       | `string`                 | —      | 点击复制时写入剪贴板的文本                            |
| `showCopy`       | `boolean`                | `true` | 是否显示复制按钮                                      |
| `showRegenerate` | `boolean`                | `true` | 是否显示重新生成按钮                                  |
| `showFeedback`   | `boolean`                | `true` | 是否显示点赞 / 点踩按钮                               |
| `feedback`       | `'up' \| 'down' \| null` | `null` | 当前反馈态（支持 `v-model:feedback`，再次点击可取消） |
| `tokens`         | `number`                 | —      | 右侧显示的总 Token 数                                 |
| `durationMs`     | `number`                 | —      | 右侧显示的耗时（自动格式化 `ms` / `s`）               |
| `model`          | `string`                 | —      | 右侧显示的模型名称                                    |

- **Events**: `copy: []`、`regenerate: []`、`update:feedback: [value: AiFeedbackValue]`
- **Slots**: `extra`（左侧扩展按钮插槽）
