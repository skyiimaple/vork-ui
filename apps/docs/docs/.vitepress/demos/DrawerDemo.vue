<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VDrawer, useToast } from 'vork-ui'

const toast = useToast()
const open = ref(false)
const side = ref<'right' | 'left'>('right')
const size = ref<'sm' | 'md' | 'lg'>('md')

function openDrawer(nextSide: 'right' | 'left', nextSize: 'sm' | 'md' | 'lg') {
  side.value = nextSide
  size.value = nextSize
  open.value = true
}

function applyDrawer() {
  open.value = false
  toast.success('抽屉变更已应用')
}
</script>

<template>
  <div class="drawer-demo">
    <div class="drawer-demo__row">
      <v-button variant="primary" @click="openDrawer('right', 'md')">右侧抽屉 (md)</v-button>
      <v-button variant="outline" @click="openDrawer('left', 'sm')">左侧窄抽屉 (sm)</v-button>
      <v-button variant="outline" @click="openDrawer('right', 'lg')">右侧宽抽屉 (lg)</v-button>
    </div>

    <v-drawer
      v-model:open="open"
      :side="side"
      :size="size"
      title="组件属性检查器"
      :description="`当前方向：${side} · 尺寸：${size}`"
    >
      <p class="drawer-demo__text">
        <code>VDrawer</code> 通过 <code>&lt;teleport to="body"&gt;</code> 挂载，支持左右滑出、
        <code>sm / md / lg</code> 三种宽度以及 <code>#header</code> / <code>#footer</code> 插槽。
      </p>
      <template #footer>
        <v-button variant="ghost" @click="open = false">关闭</v-button>
        <v-button variant="primary" @click="applyDrawer">应用更改</v-button>
      </template>
    </v-drawer>
  </div>
</template>

<style scoped>
.drawer-demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.drawer-demo__text {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--vk-text-secondary);
}
</style>
