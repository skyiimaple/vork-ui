<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VInput, VSegmented, useMessage, type MessagePlacement } from 'vork-ui'

const message = useMessage()

const placement = ref<MessagePlacement>('top')
const customOffset = ref('80px')

const placementOptions = [
  { label: '顶部 (top)', value: 'top' },
  { label: '居中 (center)', value: 'center' },
  { label: '底部 (bottom)', value: 'bottom' },
]

function triggerWithPlacement() {
  const labelMap: Record<MessagePlacement, string> = {
    top: '顶部消息提示',
    center: '居中消息提示',
    bottom: '底部消息提示',
  }
  message.info(labelMap[placement.value], {
    placement: placement.value,
  })
}

function triggerWithCustomOffset() {
  const offset = customOffset.value.trim() || '80px'
  message.success(`自定义位置 (${placement.value} / ${offset})`, {
    placement: placement.value,
    offset,
  })
}

function triggerLoading() {
  const id = message.loading('正在同步数据…', {
    placement: placement.value,
  })
  window.setTimeout(() => {
    message.dismiss(id)
    message.success('数据同步完成', { placement: placement.value })
  }, 1500)
}
</script>

<template>
  <div class="message-demo">
    <div class="message-demo__row">
      <v-button variant="outline" icon="info" @click="message.info('已复制到剪贴板')">
        Info 消息
      </v-button>
      <v-button variant="primary" icon="circle-check" @click="message.success('文章已保存为草稿')">
        Success 成功
      </v-button>
      <v-button
        variant="secondary"
        icon="triangle-alert"
        @click="message.warning('当前内容尚未发布')"
      >
        Warning 警告
      </v-button>
      <v-button
        variant="danger"
        icon="circle-x"
        @click="message.error('保存失败，请稍后重试', { closable: true })"
      >
        Error 可关闭
      </v-button>
      <v-button variant="outline" @click="triggerLoading">Loading 加载中</v-button>
      <v-button variant="ghost" @click="message.clear()">清空全部</v-button>
    </div>

    <div class="message-demo__controls">
      <v-segmented v-model="placement" :options="placementOptions" size="sm" />
      <v-button size="sm" variant="outline" @click="triggerWithPlacement">
        按所选位置弹出
      </v-button>
    </div>

    <div class="message-demo__controls">
      <v-input
        v-model="customOffset"
        size="sm"
        placeholder="如 80px、120、25vh"
        style="width: 180px"
      />
      <v-button size="sm" variant="primary" @click="triggerWithCustomOffset">
        按自定义高度弹出
      </v-button>
    </div>
  </div>
</template>

<style scoped>
.message-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.message-demo__row,
.message-demo__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
</style>
