<script setup lang="ts">
import { computed, ref } from 'vue'
import { VButton, VFormField, VInput, VSelect, VSwitch, VTextarea, useToast } from 'vork-ui'

const toast = useToast()
const submitted = ref(false)
const appName = ref('')
const provider = ref<string>('openai_compatible')
const description = ref('')
const enabled = ref(true)

const nameError = computed(() => (submitted.value && !appName.value.trim() ? '请填写平台名称' : ''))

function handleSubmit() {
  submitted.value = true
  if (nameError.value) {
    toast.error('表单校验未通过，请检查必填字段')
    return
  }
  toast.success(`已保存平台「${appName.value.trim()}」`)
}
</script>

<template>
  <form class="form-demo" @submit.prevent="handleSubmit">
    <v-form-field
      label="平台名称"
      for-id="demo-platform-name"
      required
      :error="nameError"
      hint="用于 AI 网关调度与后台列表展示"
    >
      <v-input
        id="demo-platform-name"
        v-model="appName"
        :invalid="Boolean(nameError)"
        placeholder="例如：DeepSeek 生产集群"
      />
    </v-form-field>

    <v-form-field label="协议类型" for-id="demo-protocol" required>
      <v-select
        id="demo-protocol"
        v-model="provider"
        :options="[
          { label: 'OpenAI Compatible', value: 'openai_compatible' },
          { label: 'Anthropic', value: 'anthropic' },
          { label: 'Gemini', value: 'gemini' },
        ]"
      />
    </v-form-field>

    <v-form-field label="备注说明" for-id="demo-desc" hint="可选，最多 200 字">
      <v-textarea
        id="demo-desc"
        v-model="description"
        :rows="2"
        :maxlength="200"
        show-count
        placeholder="记录密钥限额与归属团队…"
      />
    </v-form-field>

    <div class="form-demo__foot">
      <v-switch v-model="enabled" label="立即启用该路由" />
      <v-button type="submit" variant="primary" icon="check">保存配置</v-button>
    </div>
  </form>
</template>

<style scoped>
.form-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 520px;
}

.form-demo__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 4px;
}
</style>
