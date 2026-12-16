<script setup lang="ts">
import { VButton, VEmptyState, useToast } from 'vork-ui'

const toast = useToast()
</script>

<template>
  <v-empty-state
    icon="package"
    title="还没有创建任何 SVG 动图资产"
    description="支持上传 .svg 文件或直接粘贴纯 CSS @keyframes / SMIL 源码，系统会自动完成安全消毒。"
  >
    <template #action>
      <v-button variant="primary" icon="plus" @click="toast.info('触发新建资产弹窗')">
        新建 SVG 资产
      </v-button>
    </template>
  </v-empty-state>
</template>
