<script setup lang="ts">
import { VButton, VDropdown, VPopover, type VDropdownItem, useToast } from 'vork-ui'

const toast = useToast()

const menuItems: readonly VDropdownItem[] = [
  { key: 'edit', label: '编辑资产', icon: 'pencil' },
  { key: 'copy', label: '复制代码标识', icon: 'copy' },
  { key: 'sep-1', separator: true },
  { key: 'archive', label: '归档（禁用）', icon: 'package', disabled: true },
  { key: 'delete', label: '永久删除', icon: 'trash-2', danger: true },
]

function onSelect(_key: string, item: VDropdownItem) {
  toast.info(`点击菜单项：${item.label ?? item.key}`)
}
</script>

<template>
  <div class="pd-demo">
    <v-popover placement="bottom" width="280px">
      <template #trigger>
        <v-button variant="outline" icon="sliders-horizontal">打开 VPopover 浮层</v-button>
      </template>
      <template #default="{ close }">
        <div class="pd-demo__popover">
          <div class="pd-demo__title">筛选条件</div>
          <p class="pd-demo__desc">
            支持 <code>click</code> 或 <code>hover</code> 触发，并暴露 <code>close()</code> 方法。
          </p>
          <div class="pd-demo__foot">
            <v-button size="sm" variant="primary" @click="close()">确定</v-button>
          </div>
        </div>
      </template>
    </v-popover>

    <v-dropdown :items="menuItems" align="start" @select="onSelect">
      <template #trigger>
        <v-button variant="secondary" icon-right="chevron-down">VDropdown 下拉菜单</v-button>
      </template>
    </v-dropdown>
  </div>
</template>

<style scoped>
.pd-demo {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.pd-demo__popover {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pd-demo__title {
  font-size: 13px;
  font-weight: 600;
  color: var(--vk-text-primary);
}

.pd-demo__desc {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--vk-text-secondary);
}

.pd-demo__foot {
  display: flex;
  justify-content: flex-end;
}
</style>
