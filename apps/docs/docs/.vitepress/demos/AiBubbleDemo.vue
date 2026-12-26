<script setup lang="ts">
import { VAiActionBar, VAiBubble } from 'vork-ui'
</script>

<template>
  <div class="ai-bubble-demo">
    <v-ai-bubble role="system" content="会话上下文已连接：vork-ui@0.1.0 文档知识库" />

    <v-ai-bubble role="user" content="请说明 VAppShell 的默认折叠模式。" timestamp="15:20" />

    <v-ai-bubble
      role="assistant"
      content="VAppShell 默认使用 collapseMode='hidden'（224px ↔ 0px 完全隐藏），也支持切换为 'rail'（64px 图标轨），并内置 ⌘B / Ctrl+B 快捷键。"
      timestamp="15:20"
    >
      <template #footer>
        <v-ai-action-bar
          copy-text="VAppShell 默认使用 collapseMode='hidden'..."
          :tokens="86"
          :duration-ms="640"
          model="deepseek-flash"
        />
      </template>
    </v-ai-bubble>

    <v-ai-bubble role="assistant" content="正在持续生成回答" status="streaming" />

    <v-ai-bubble role="assistant" status="error" error-text="上游请求超时（HTTP 504）" />
  </div>
</template>

<style scoped>
.ai-bubble-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
</style>
