<script setup lang="ts">
import AiStreamDemo from '../.vitepress/demos/AiStreamDemo.vue'
</script>

# useAiStream 流式状态管理

`useAiStream` 用于管理 AI 对话流式输出的完整生命周期（`idle` / `streaming` / `done` / `aborted` / `error`），内置 `AbortController`、思考过程与正文双通道累积、耗时统计及组件卸载自动中断；同时导出 `parseSseLines` 辅助解析标准 SSE 增量分块。

## 在线演示

<demo-box title="流式生成与随时中断">
  <ai-stream-demo />
</demo-box>

## 用法示例

```ts
import { parseSseLines, useAiStream } from 'vork-ui'

const stream = useAiStream({
  onDone: ({ content, durationMs }) => {
    console.log('生成完成', durationMs, content.length)
  },
})

async function fetchSse(prompt: string) {
  await stream.start(async ({ signal, push }) => {
    const res = await fetch('/api/v1/ai/stream', {
      method: 'POST',
      signal,
      body: JSON.stringify({ prompt }),
    })
    const reader = res.body?.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (reader) {
      const { value, done } = await reader.read()
      if (done) break
      const parsed = parseSseLines(buffer + decoder.decode(value, { stream: true }))
      buffer = parsed.rest
      for (const payload of parsed.events) {
        if (payload === '[DONE]') return
        const chunk = JSON.parse(payload)
        push({ delta: chunk.delta, thinkingDelta: chunk.thinkingDelta })
      }
    }
  })
}
```

## API

### 返回值

| 字段          | 类型                                            | 说明                                                            |
| ------------- | ----------------------------------------------- | --------------------------------------------------------------- |
| `status`      | `DeepReadonly<Ref<AiStreamStatus>>`             | `'idle' \| 'streaming' \| 'done' \| 'aborted' \| 'error'`       |
| `isStreaming` | `ComputedRef<boolean>`                          | 是否正在流式输出                                                |
| `content`     | `DeepReadonly<Ref<string>>`                     | 累积的正文文本                                                  |
| `thinking`    | `DeepReadonly<Ref<string>>`                     | 累积的思考过程文本                                              |
| `error`       | `DeepReadonly<Ref<string \| null>>`             | 失败时的错误消息                                                |
| `durationMs`  | `DeepReadonly<Ref<number>>`                     | 本次请求总耗时（ms）                                            |
| `usage`       | `DeepReadonly<Ref<AiStreamUsage \| null>>`      | Token 用量统计                                                  |
| `start`       | `(producer: AiStreamProducer) => Promise<void>` | 启动一次流式请求（支持返回 `AsyncIterable` 或使用 `push` 回调） |
| `abort`       | `() => void`                                    | 立即中止当前请求并切换状态为 `aborted`                          |
| `reset`       | `() => void`                                    | 中止请求并重置所有状态                                          |

### `parseSseLines(buffer: string)`

将跨 chunk 的原始 SSE 文本拆分为完整的 `data:` 负载数组 `events` 与未闭合的尾部残留 `rest`。
