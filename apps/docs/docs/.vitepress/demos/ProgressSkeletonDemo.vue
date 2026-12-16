<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VProgressBar, VSkeleton } from 'vork-ui'

const usage = ref(58)
</script>

<template>
  <div class="ps-demo">
    <div class="ps-demo__section">
      <div class="ps-demo__head">
        <span>VProgressBar 进度条（自动随 warningAt / dangerAt 变色）</span>
        <div class="ps-demo__btns">
          <v-button size="sm" variant="ghost" @click="usage = 42">42%</v-button>
          <v-button size="sm" variant="ghost" @click="usage = 85">85% (预警)</v-button>
          <v-button size="sm" variant="ghost" @click="usage = 100">100% (超限)</v-button>
        </div>
      </div>
      <v-progress-bar :value="usage" show-label label="每日 Token 配额" size="md" />
      <v-progress-bar :value="35" :max="100" size="sm" />
    </div>

    <div class="ps-demo__section">
      <div class="ps-demo__label">VSkeleton 骨架屏占位 (text / circle / rect)</div>
      <div class="ps-demo__skel-row">
        <v-skeleton variant="circle" width="42px" height="42px" />
        <div class="ps-demo__skel-lines">
          <v-skeleton variant="text" :lines="2" />
        </div>
      </div>
      <v-skeleton variant="rect" height="64px" />
    </div>
  </div>
</template>

<style scoped>
.ps-demo {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ps-demo__section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ps-demo__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vk-text-secondary);
}

.ps-demo__btns {
  display: flex;
  gap: 4px;
}

.ps-demo__label {
  font-size: 12px;
  font-weight: 600;
  color: var(--vk-text-secondary);
}

.ps-demo__skel-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ps-demo__skel-lines {
  flex: 1;
}
</style>
