<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VIconButton, useToast } from 'vork-ui'

const toast = useToast()
const loading = ref(false)

function triggerLoading() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    toast.success('操作提交完成')
  }, 1200)
}
</script>

<template>
  <div class="btn-demo">
    <div class="btn-demo__group">
      <div class="btn-demo__label">按钮变体 (Variant)</div>
      <div class="btn-demo__row">
        <v-button variant="primary">Primary 主按钮</v-button>
        <v-button variant="secondary">Secondary 次按钮</v-button>
        <v-button variant="outline">Outline 描边</v-button>
        <v-button variant="ghost">Ghost 幽灵</v-button>
        <v-button variant="danger">Danger 危险</v-button>
      </div>
    </div>

    <div class="btn-demo__group">
      <div class="btn-demo__label">尺寸与状态 (Size, Icon & Loading)</div>
      <div class="btn-demo__row">
        <v-button size="sm" icon="plus">小号按钮</v-button>
        <v-button size="md" variant="primary" icon="rocket">默认按钮</v-button>
        <v-button size="lg" variant="outline" icon-right="arrow-right">大号带右图标</v-button>
        <v-button variant="primary" :loading="loading" @click="triggerLoading">
          {{ loading ? '提交中…' : '点击加载' }}
        </v-button>
        <v-button disabled>禁用状态</v-button>
      </div>
    </div>

    <div class="btn-demo__group">
      <div class="btn-demo__label">图标按钮 (VIconButton)</div>
      <div class="btn-demo__row">
        <v-icon-button icon="search" label="搜索" />
        <v-icon-button icon="settings" label="设置" variant="outline" />
        <v-icon-button icon="plus" label="新建" variant="primary" rounded />
        <v-icon-button icon="trash-2" label="删除" variant="danger" rounded />
        <v-icon-button icon="refresh-cw" label="刷新中" loading variant="secondary" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.btn-demo {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.btn-demo__label {
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vk-text-secondary);
}

.btn-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
</style>
