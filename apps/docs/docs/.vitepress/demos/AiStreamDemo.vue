<script setup lang="ts">
import { VAiBubble, VAiThinking, VBadge, VButton, useAiStream } from 'vork-ui'

const stream = useAiStream()

function delay(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms)
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })
}

function startDemoStream() {
  void stream.start(async ({ signal, push }) => {
    push({ thinkingDelta: '解析 SSE 数据流…\n准备逐字推送 token…' })
    await delay(300, signal)

    const text =
      'useAiStream() 内置 AbortController 生命周期管理，支持 AsyncIterable 与 push() 回调两种流式生产者，组件卸载时自动安全中断。'
    for (const ch of text.split('')) {
      await delay(28, signal)
      push({ delta: ch })
    }
    push({ usage: { totalTokens: 64 } })
  })
}
</script>

<template>
  <div class="ai-stream-demo">
    <div class="ai-stream-demo__bar">
      <v-button
        size="sm"
        variant="primary"
        icon="play"
        :disabled="stream.isStreaming.value"
        @click="startDemoStream"
      >
        启动流式输出
      </v-button>
      <v-button
        size="sm"
        variant="danger"
        icon="square"
        :disabled="!stream.isStreaming.value"
        @click="stream.abort()"
      >
        中断 (abort)
      </v-button>
      <v-button size="sm" variant="ghost" @click="stream.reset()">重置</v-button>
      <v-badge tone="accent">status: {{ stream.status.value }}</v-badge>
    </div>

    <v-ai-thinking
      v-if="stream.thinking.value"
      :status="stream.isStreaming.value ? 'thinking' : 'done'"
      :content="stream.thinking.value"
      default-open
    />

    <v-ai-bubble
      v-if="stream.content.value || stream.isStreaming.value"
      role="assistant"
      :content="stream.content.value"
      :status="
        stream.isStreaming.value
          ? 'streaming'
          : stream.status.value === 'aborted'
            ? 'interrupted'
            : 'done'
      "
    />
  </div>
</template>

<style scoped>
.ai-stream-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ai-stream-demo__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
</style>
