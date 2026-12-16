<script setup lang="ts">
import { ref } from 'vue'
import { VAiActionBar, VBadge, type AiFeedbackValue, useToast } from 'vork-ui'

const toast = useToast()
const feedback = ref<AiFeedbackValue>(null)

function handleRegenerate() {
  toast.info('正在重新生成回答…')
}
</script>

<template>
  <div class="ai-act-demo">
    <v-ai-action-bar
      v-model:feedback="feedback"
      copy-text="这是由 vork-ui VAiActionBar 复制的文本内容。"
      :tokens="428"
      :duration-ms="1120"
      model="claude-3-7-sonnet"
      @regenerate="handleRegenerate"
    >
      <template #extra>
        <v-badge v-if="feedback" :tone="feedback === 'up' ? 'success' : 'warning'">
          反馈：{{ feedback === 'up' ? '有帮助' : '需改进' }}
        </v-badge>
      </template>
    </v-ai-action-bar>
  </div>
</template>

<style scoped>
.ai-act-demo {
  padding: 10px 12px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-md);
  background: var(--vk-bg-surface);
}
</style>
