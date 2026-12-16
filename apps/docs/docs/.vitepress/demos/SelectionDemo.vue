<script setup lang="ts">
import { computed, ref } from 'vue'
import { VCheckbox, VSwitch } from 'vork-ui'

const checkA = ref(true)
const checkB = ref(false)
const autoDeploy = ref(true)
const compactMode = ref(false)

const allChecked = computed({
  get: () => checkA.value && checkB.value,
  set: (val: boolean) => {
    checkA.value = val
    checkB.value = val
  },
})

const isIndeterminate = computed(
  () => (checkA.value || checkB.value) && !(checkA.value && checkB.value),
)
</script>

<template>
  <div class="sel-demo">
    <div class="sel-demo__col">
      <div class="sel-demo__title">VCheckbox 复选框</div>
      <v-checkbox
        v-model="allChecked"
        :indeterminate="isIndeterminate"
        label="全选权限模块"
        description="支持 indeterminate 半选态联动"
      />
      <div class="sel-demo__indent">
        <v-checkbox v-model="checkA" label="读取文章列表 (articles:read)" />
        <v-checkbox v-model="checkB" label="发布与下线 (articles:publish)" />
        <v-checkbox :model-value="true" disabled label="系统超级管理员（不可修改）" />
      </div>
    </div>

    <div class="sel-demo__col">
      <div class="sel-demo__title">VSwitch 开关</div>
      <v-switch v-model="autoDeploy" label="合并 main 后自动构建并发布" />
      <v-switch v-model="compactMode" size="sm" label="紧凑表格密度 (size=sm)" />
      <v-switch :model-value="false" disabled label="维护模式（只读禁用）" />
    </div>
  </div>
</template>

<style scoped>
.sel-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}

.sel-demo__col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sel-demo__title {
  font-size: 12px;
  font-weight: 600;
  color: var(--vk-text-secondary);
}

.sel-demo__indent {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-left: 20px;
}
</style>
