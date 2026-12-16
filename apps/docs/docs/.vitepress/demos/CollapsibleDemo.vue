<script setup lang="ts">
import { ref } from 'vue'
import { VBadge, VButton, VCollapsible } from 'vork-ui'

const controlledOpen = ref(false)
</script>

<template>
  <div class="col-demo">
    <v-collapsible default-open title="非受控折叠面板（默认展开）">
      <p class="col-demo__body">
        通过 <code>default-open</code> 即可开启非受控模式，支持点击标题栏展开或收起。
      </p>
    </v-collapsible>

    <div class="col-demo__toolbar">
      <v-button size="sm" variant="outline" @click="controlledOpen = !controlledOpen">
        外部切换受控状态：{{ controlledOpen ? '已展开' : '已收起' }}
      </v-button>
    </div>

    <v-collapsible v-model:open="controlledOpen">
      <template #trigger="{ open }">
        <span class="col-demo__custom-trigger">
          <span>自定义触发器插槽 (#trigger)</span>
          <v-badge :tone="open ? 'success' : 'default'">{{ open ? '展开中' : '已折叠' }}</v-badge>
        </span>
      </template>
      <p class="col-demo__body">
        <code>#trigger</code> 插槽暴露 <code>open</code> 状态，方便结合徽标或图标定制标题栏。
      </p>
    </v-collapsible>

    <v-collapsible disabled title="禁用态折叠面板 (disabled)">
      <p class="col-demo__body">禁用状态无法切换。</p>
    </v-collapsible>
  </div>
</template>

<style scoped>
.col-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.col-demo__toolbar {
  display: flex;
  justify-content: flex-start;
}

.col-demo__custom-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.col-demo__body {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--vk-text-secondary);
}
</style>
