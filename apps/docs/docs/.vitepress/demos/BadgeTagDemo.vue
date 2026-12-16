<script setup lang="ts">
import { ref } from 'vue'
import { VBadge, VButton, VTag, useToast } from 'vork-ui'

const toast = useToast()
const tags = ref(['Vue 3', 'TypeScript', 'Warm Studio', 'Zero Runtime Deps'])
const selectedTag = ref('Vue 3')

function removeTag(target: string) {
  tags.value = tags.value.filter((item) => item !== target)
  toast.info(`移除了标签「${target}」`)
}

function resetTags() {
  tags.value = ['Vue 3', 'TypeScript', 'Warm Studio', 'Zero Runtime Deps']
}
</script>

<template>
  <div class="bt-demo">
    <div>
      <div class="bt-demo__label">VBadge 状态徽标（7 种语义色调与脉冲圆点）</div>
      <div class="bt-demo__row">
        <v-badge tone="default">Default</v-badge>
        <v-badge tone="accent" dot>Accent</v-badge>
        <v-badge tone="info" dot>Info</v-badge>
        <v-badge tone="success" dot pulse>运行中</v-badge>
        <v-badge tone="warning" dot>配额预警</v-badge>
        <v-badge tone="danger" dot pulse>服务异常</v-badge>
        <v-badge tone="violet">AI Gateway</v-badge>
      </div>
    </div>

    <div>
      <div class="bt-demo__label">VTag 标签（可选中 / 可关闭）</div>
      <div class="bt-demo__row">
        <v-tag
          v-for="item in tags"
          :key="item"
          icon="tag"
          clickable
          closable
          :selected="selectedTag === item"
          @click="selectedTag = item"
          @close="removeTag(item)"
        >
          {{ item }}
        </v-tag>
        <v-button v-if="tags.length < 4" size="sm" variant="ghost" @click="resetTags">
          重置标签
        </v-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bt-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.bt-demo__label {
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vk-text-secondary);
}

.bt-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
</style>
