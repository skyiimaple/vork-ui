<script setup lang="ts">
import { ref } from 'vue'
import { VSelect, type SelectValue, type VSelectOption } from 'vork-ui'

const protocol = ref<SelectValue>('openai_compatible')
const region = ref<SelectValue | null>(null)

const protocolOptions: readonly VSelectOption[] = [
  {
    label: 'OpenAI Compatible',
    value: 'openai_compatible',
    description: '通用 /v1/chat/completions',
  },
  { label: 'Anthropic Messages', value: 'anthropic', description: 'Claude 系列原生协议' },
  { label: 'Google Gemini', value: 'gemini', description: 'Gemini API 标准接口' },
  { label: 'Legacy Soap (已停用)', value: 'soap', disabled: true },
]

const regionOptions: readonly VSelectOption[] = [
  { label: 'cn-shanghai (上海)', value: 'cn-shanghai' },
  { label: 'cn-beijing (北京)', value: 'cn-beijing' },
  { label: 'ap-southeast-1 (新加坡)', value: 'ap-southeast-1' },
  { label: 'us-west-1 (硅谷)', value: 'us-west-1' },
]
</script>

<template>
  <div class="select-demo">
    <div class="select-demo__item">
      <div class="select-demo__label">基础选择器（含选项说明与禁用项）</div>
      <v-select v-model="protocol" :options="protocolOptions" />
    </div>
    <div class="select-demo__item">
      <div class="select-demo__label">可搜索选择器 (searchable)</div>
      <v-select
        v-model="region"
        :options="regionOptions"
        searchable
        placeholder="搜索并选择区域…"
      />
    </div>
  </div>
</template>

<style scoped>
.select-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

.select-demo__label {
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vk-text-secondary);
}
</style>
