<script setup lang="ts">
import { ref } from 'vue'
import { VInput, VTextarea } from 'vork-ui'

const keyword = ref('vork-ui')
const tokenValue = ref('vk_live_9f8e7d6c5b4a')
const summary = ref('支持 Warm Studio × Obsidian 双主题、十字交点折叠侧栏与安全 SVG 动效。')
</script>

<template>
  <div class="input-demo">
    <div class="input-demo__grid">
      <v-input v-model="keyword" prefix-icon="search" clearable placeholder="搜索组件…" />
      <v-input
        v-model="tokenValue"
        prefix-icon="key-round"
        suffix-icon="copy"
        mono
        readonly
        placeholder="只读密钥"
      />
      <v-input size="sm" placeholder="小尺寸 sm" />
      <v-input size="lg" invalid placeholder="校验错误状态 (invalid)" />
    </div>

    <v-textarea
      v-model="summary"
      :rows="3"
      :maxlength="120"
      show-count
      placeholder="请输入组件描述…"
    />
  </div>
</template>

<style scoped>
.input-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.input-demo__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}
</style>
