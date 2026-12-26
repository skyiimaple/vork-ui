<script setup lang="ts">
import { ref } from 'vue'
import { VDatePicker, VInput } from 'vork-ui'

const dateValue = ref('2026-12-26')
const dateTimeValue = ref('2026-12-26T15:30')
const limitedValue = ref('2026-12-18')
const compatValue = ref('')
</script>

<template>
  <div class="dp-demo">
    <div class="dp-demo__item">
      <div class="dp-demo__label">基础日期选择 (mode="date")</div>
      <v-date-picker v-model="dateValue" placeholder="请选择日期" />
      <div class="dp-demo__hint">当前值：{{ dateValue || '空' }}</div>
    </div>

    <div class="dp-demo__item">
      <div class="dp-demo__label">日期时间选择 (mode="datetime")</div>
      <v-date-picker v-model="dateTimeValue" mode="datetime" placeholder="请选择日期与时间" />
      <div class="dp-demo__hint">当前值：{{ dateTimeValue || '空' }}</div>
    </div>

    <div class="dp-demo__item">
      <div class="dp-demo__label">范围限制 (min / max) 与尺寸 sm</div>
      <v-date-picker
        v-model="limitedValue"
        size="sm"
        min="2026-12-10"
        max="2026-12-28"
        placeholder="仅限 12-10 至 12-28"
      />
      <div class="dp-demo__hint">当前值：{{ limitedValue || '空' }}</div>
    </div>

    <div class="dp-demo__item">
      <div class="dp-demo__label">VInput 兼容模式 (type="date")</div>
      <v-input v-model="compatValue" type="date" clearable placeholder="自动使用自定义选择器" />
      <div class="dp-demo__hint">当前值：{{ compatValue || '空' }}</div>
    </div>
  </div>
</template>

<style scoped>
.dp-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

.dp-demo__label {
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vk-text-secondary);
}

.dp-demo__hint {
  margin-top: 6px;
  font-family: var(--vk-font-mono);
  font-size: 11.5px;
  color: var(--vk-text-muted);
}
</style>
