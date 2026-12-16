<script setup lang="ts">
import { VCodeBlock, VTextClamp } from 'vork-ui'

const sampleCode = `import { VAppShell, VButton, useToast } from 'vork-ui'

export function notifySave() {
  const toast = useToast()
  toast.success('配置已生效')
}`

const longText =
  'vork-ui 是 Vork Monorepo 中唯一面向 npm.js 公开发布的 Vue 3 组件库，内置 Warm Studio 亮色与 Obsidian 暗色双套设计令牌（--vk-*）、十字交点可折叠应用壳层（VAppShell）、139+ 纯 VNode 静态图标以及经过双层白名单消毒与作用域隔离的动效 SVG 系统（VMotionSvg）。'
</script>

<template>
  <div class="ct-demo">
    <v-code-block :code="sampleCode" language="ts" title="src/notify.ts" copyable />

    <div class="ct-demo__clamp">
      <div class="ct-demo__label">VTextClamp 多行文本折叠与复制 (mode="inline")</div>
      <v-text-clamp :text="longText" :lines="2" mode="inline" copyable />
    </div>
  </div>
</template>

<style scoped>
.ct-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ct-demo__clamp {
  padding: 14px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-md);
  background: var(--vk-bg-surface);
}

.ct-demo__label {
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vk-text-secondary);
}
</style>
