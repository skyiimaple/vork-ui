<script setup lang="ts">
import AiToolCallDemo from '../.vitepress/demos/AiToolCallDemo.vue'
</script>

# VAiToolCall 工具调用

用于展示 Agent / MCP 工具调用的状态、摘要、执行耗时以及可折叠的输入/输出 JSON 数据。

## 在线演示

<demo-box title="运行中、成功展开与失败状态">
  <ai-tool-call-demo />
  <template #code>

```vue
<template>
  <v-ai-tool-call
    name="postgres_explain_query"
    status="success"
    summary="查询耗时 4.2ms"
    :input="{ sql: 'SELECT ...' }"
    :output="{ rows: 1 }"
    :duration-ms="240"
    default-open
  />
</template>
```

  </template>
</demo-box>

## Props

| 属性          | 类型                                             | 默认值      | 说明                                    |
| ------------- | ------------------------------------------------ | ----------- | --------------------------------------- |
| `name`        | `string`                                         | **必填**    | 工具函数或 MCP 工具名称                 |
| `status`      | `'pending' \| 'running' \| 'success' \| 'error'` | `'success'` | 执行状态                                |
| `summary`     | `string`                                         | —           | 头部右侧单行简要说明                    |
| `input`       | `unknown`                                        | —           | 工具入参（对象会自动格式化为缩进 JSON） |
| `output`      | `unknown`                                        | —           | 工具返回结果                            |
| `error`       | `string`                                         | —           | 失败时的错误详情                        |
| `durationMs`  | `number`                                         | —           | 执行耗时（毫秒）                        |
| `open`        | `boolean \| undefined`                           | `undefined` | 受控展开状态（支持 `v-model:open`）     |
| `defaultOpen` | `boolean`                                        | `false`     | 非受控默认展开状态                      |

## Events & Slots

- **Events**: `update:open: [value: boolean]`
- **Slots**: `input`、`output`、`extra`
