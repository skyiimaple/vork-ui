<script setup lang="ts">
import { ref } from 'vue'
import { VAiModelPicker, VBadge, type VAiModelOption } from 'vork-ui'

const modelId = ref<string | null>('deepseek-r1')

const models: readonly VAiModelOption[] = [
  {
    id: 'deepseek-r1',
    label: 'DeepSeek R1',
    provider: 'DeepSeek',
    description: '适合复杂推理、代码重构与根因分析',
    contextWindow: '64K',
    tags: ['Reasoning'],
  },
  {
    id: 'deepseek-v3',
    label: 'DeepSeek V3',
    provider: 'DeepSeek',
    description: '高性价比通用对话与结构化输出',
    contextWindow: '64K',
    tags: ['Fast'],
  },
  {
    id: 'claude-3-7-sonnet',
    label: 'Claude 3.7 Sonnet',
    provider: 'Anthropic',
    description: '工程能力均衡，长程工具调用稳定',
    contextWindow: '200K',
    tags: ['Tools', 'Vision'],
  },
  {
    id: 'gemini-2.5-pro',
    label: 'Gemini 2.5 Pro',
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
