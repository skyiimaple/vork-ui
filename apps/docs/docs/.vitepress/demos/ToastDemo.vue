<script setup lang="ts">
import { VButton, useToast } from 'vork-ui'

const toast = useToast()
</script>

<template>
  <div class="toast-demo">
    <v-button variant="outline" icon="info" @click="toast.info('已同步最新网关目录')">
      Info 提示
    </v-button>
    <v-button
      variant="primary"
      icon="circle-check"
      @click="toast.success('SVG 动图资产已通过白名单校验', { title: '保存成功' })"
    >
      Success (带标题)
    </v-button>
    <v-button
      variant="secondary"
      icon="triangle-alert"
      @click="toast.warning('当前账号每日 Token 配额已使用 85%')"
    >
      Warning 预警
    </v-button>
    <v-button
      variant="danger"
      icon="circle-x"
      @click="toast.error('上游接口返回 HTTP 503', { duration: 5000 })"
    >
      Error 错误
    </v-button>
    <v-button variant="ghost" @click="toast.clear()">清空全部</v-button>
  </div>
</template>

<style scoped>
.toast-demo {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
