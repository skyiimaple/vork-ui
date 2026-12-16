<script setup lang="ts">
import AiThinkingDemo from '../.vitepress/demos/AiThinkingDemo.vue'
</script>

# VAiThinking 深度思考

用于展示推理模型的思考过程（Chain-of-Thought），支持思考中脉冲徽标、自动格式化耗时、受控与非受控折叠切换。

## 在线演示

<demo-box title="推理中状态与受控折叠">
  <ai-thinking-demo />
  <template #code>

```vue
<template>
  <v-ai-thinking v-model:open="open" status="done" :duration-ms="1850" content="推理过程文本..." />
</template>
```

  </template>
</demo-box>

## Props

| 属性          | 类型                              | 默认值      | 说明                                                                              |
| ------------- | --------------------------------- | ----------- | --------------------------------------------------------------------------------- |
| `title`       | `string`                          | —           | 自定义标题；未传入时根据 `status` 自动展示「深度思考中… / 已深度思考 / 推理中断」 |
| `content`     | `string`                          | `''`        | 推理过程文本                                                                      |
| `status`      | `'thinking' \| 'done' \| 'error'` | `'done'`    | 思考状态                                                                          |
| `durationMs`  | `number`                          | —           | 耗时（毫秒）；`< 1000` 显示 `ms`，否则自动换算为 `s`                              |
| `open`        | `boolean \| undefined`            | `undefined` | 受控展开状态（支持 `v-model:open`）                                               |
| `defaultOpen` | `boolean`                         | `false`     | 非受控模式下的默认展开状态                                                        |

## Events & Slots

- **Events**: `update:open: [value: boolean]`
- **Slots**: `default`（自定义推理体内容）、`extra`（头部右侧补充信息）
