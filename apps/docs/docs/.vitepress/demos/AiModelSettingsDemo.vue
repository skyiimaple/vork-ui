<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  VAiModelPicker,
  VAiModelSettings,
  VButton,
  VSwitch,
  toAiModelPickerOptions,
  type VAiProviderConfig,
} from 'vork-ui'

const activeProviderId = ref<string | null>('openai')
const selectedModelId = ref<string | null>('openai:gpt-6.1-sol')
const demoEngine = ref(false)
const testMessage = ref('')

const providers = ref<VAiProviderConfig[]>([
  {
    id: 'openai',
    name: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    apiKey: 'sk-demo-openai',
    enabled: true,
    models: [
      {
        id: 'gpt-6.1-sol',
        label: 'GPT-6.1 Sol',
        description: '多模态旗舰模型',
        tags: ['Vision', 'Tools'],
        enabled: true,
      },
      {
        id: 'gpt-6-luna',
        label: 'GPT-6 Luna',
        description: '更快、更便宜的日常模型',
        tags: ['Fast'],
        enabled: true,
      },
    ],
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    baseUrl: 'https://api.anthropic.com',
    apiKey: '',
    enabled: true,
    models: [
      {
        id: 'claude-sonnet-5-6',
        label: 'Claude Sonnet 5.6',
        description: '长上下文与工具调用',
        tags: ['200K'],
        enabled: true,
      },
    ],
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    baseUrl: 'https://api.deepseek.com',
    apiKey: 'sk-demo-deepseek',
    enabled: false,
    models: [
      {
        id: 'deepseek-flash',
        label: 'DeepSeek V4.1 Flash',
        tags: ['Fast'],
        enabled: true,
      },
    ],
  },
])

const pickerModels = computed(() => toAiModelPickerOptions(providers.value))

function testConnection(provider: VAiProviderConfig) {
  testMessage.value = `已模拟测试「${provider.name}」：组件本身不发请求，结果由使用方展示。`
}
</script>

<template>
  <div class="ai-settings-demo">
    <v-ai-model-settings v-model="providers" v-model:active-provider-id="activeProviderId">
      <template #provider-extra="{ provider }">
        <div class="ai-settings-demo__extra">
          <v-switch v-model="demoEngine" size="sm" label="演示引擎（由使用方管理）" />
          <v-button size="sm" variant="outline" icon="plug-zap" @click="testConnection(provider)">
            测试连接
          </v-button>
          <span v-if="testMessage" class="ai-settings-demo__hint">{{ testMessage }}</span>
        </div>
      </template>
    </v-ai-model-settings>

    <div class="ai-settings-demo__picker">
      <div class="ai-settings-demo__picker-label">已启用模型会映射给 VAiModelPicker</div>
      <v-ai-model-picker v-model="selectedModelId" :models="pickerModels" />
    </div>
  </div>
</template>

<style scoped>
.ai-settings-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ai-settings-demo__extra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.ai-settings-demo__hint,
.ai-settings-demo__picker-label {
  font-size: 12px;
  color: var(--vk-text-secondary);
}

.ai-settings-demo__picker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
</style>
