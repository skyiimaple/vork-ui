<script setup lang="ts">
import { ref } from 'vue'
import { VAiModelPicker, VBadge, type VAiModelOption } from 'vork-ui'

const modelId = ref<string | null>('deepseek-v4-pro')

const models: readonly VAiModelOption[] = [
  {
    id: 'deepseek-v4-pro',
    label: 'DeepSeek V4 Pro',
    provider: 'DeepSeek',
    description: '适合复杂推理、代码重构与根因分析',
    contextWindow: '1M',
    tags: ['Reasoning'],
  },
  {
    id: 'deepseek-flash',
    label: 'DeepSeek V4.1 Flash',
    provider: 'DeepSeek',
    description: '高性价比通用对话与结构化输出',
    contextWindow: '1M',
    tags: ['Fast'],
  },
  {
    id: 'claude-sonnet-5-6',
    label: 'Claude Sonnet 5.6',
    provider: 'Anthropic',
    description: '工程能力均衡，长程工具调用稳定',
    contextWindow: '200K',
    tags: ['Tools', 'Vision'],
  },
  {
    id: 'gemini-4-neon',
    label: 'Gemini 4 Neon',
    provider: 'Google',
    description: '超长上下文多模态模型',
    contextWindow: '1M',
    tags: ['1M Context'],
  },
]
</script>

<template>
  <div class="ai-model-demo">
    <v-ai-model-picker v-model="modelId" :models="models" />
    <span class="ai-model-demo__val">
      当前模型 ID：<v-badge tone="accent">{{ modelId }}</v-badge>
    </span>
  </div>
</template>

<style scoped>
.ai-model-demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.ai-model-demo__val {
  font-size: 13px;
  color: var(--vk-text-secondary);
}
</style>
