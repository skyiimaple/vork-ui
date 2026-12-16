<script setup lang="ts">
import { ref } from 'vue'
import { VAiThinking, VButton } from 'vork-ui'

const open = ref(true)
</script>

<template>
  <div class="ai-thinking-demo">
    <div class="ai-thinking-demo__bar">
      <v-button size="sm" variant="outline" @click="open = !open">
        外部切换展开：{{ open ? '已展开' : '已折叠' }}
      </v-button>
    </div>

    <v-ai-thinking
      status="thinking"
      title="正在分析代码依赖图…"
      content="1. 扫描 packages/ui/src/ai 导出符号\n2. 校验无第三方运行时依赖约束"
      default-open
    />

    <v-ai-thinking
      v-model:open="open"
      status="done"
      :duration-ms="1850"
      content="已完成全部 49 个组件的 SSR 安全性检查：window、document 与 AbortController 均已完成环境守卫。"
    />
  </div>
</template>

<style scoped>
.ai-thinking-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ai-thinking-demo__bar {
  display: flex;
}
</style>
