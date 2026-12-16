<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { VBadge, VButton, VIcon, VMotionSvg, registerIcons, unregisterIcon } from 'vork-ui'

const customIconName = 'docs-custom-hexagon'
const registered = ref(false)

registerIcons({
  [customIconName]: [
    ['polygon', { points: '12 2 21 7 21 17 12 22 3 17 3 7 12 2' }],
    ['circle', { cx: '12', cy: '12', r: '3' }],
  ],
})
registered.value = true

onUnmounted(() => {
  unregisterIcon(customIconName)
})

const customSvgMarkup = computed(
  () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 48" fill="none">
  <defs>
    <linearGradient id="beamGrad" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f97316" stop-opacity="0.2" />
      <stop offset="50%" stop-color="#f97316" stop-opacity="1" />
      <stop offset="100%" stop-color="#7c3aed" stop-opacity="0.4" />
    </linearGradient>
  </defs>
  <style>
    @keyframes slideDash {
      to { stroke-dashoffset: -40; }
    }
    .beam-line {
      stroke-dasharray: 12 8;
      animation: slideDash 1.4s linear infinite;
    }
  </style>
  <rect x="2" y="8" width="32" height="32" rx="8" fill="rgba(249,115,22,0.12)" stroke="#f97316" stroke-width="1.6" />
  <rect x="86" y="8" width="32" height="32" rx="8" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="1.6" />
  <line class="beam-line" x1="36" y1="24" x2="84" y2="24" stroke="url(#beamGrad)" stroke-width="2.6" stroke-linecap="round" />
  ${'<scr' + "ipt>alert('xss')</scr" + 'ipt>'}
</svg>`,
)

const instanceCount = ref(2)
</script>

<template>
  <div class="motion-demo">
    <div class="motion-demo__row">
      <div class="motion-demo__card">
        <div class="motion-demo__head">
          <span>VMotionSvg 消毒与作用域隔离</span>
          <v-badge tone="success">自动剥离 &lt;script&gt;</v-badge>
        </div>
        <div class="motion-demo__preview">
          <v-motion-svg
            v-for="n in instanceCount"
            :key="n"
            :markup="customSvgMarkup"
            :width="140"
            :height="56"
            label="自定义数据流动效"
          />
        </div>
        <div class="motion-demo__actions">
          <v-button
            size="sm"
            variant="outline"
            @click="instanceCount = instanceCount === 2 ? 3 : 2"
          >
            渲染 {{ instanceCount === 2 ? 3 : 2 }} 个同源实例（验证 #beamGrad ID 互不冲突）
          </v-button>
        </div>
      </div>

      <div class="motion-demo__card">
        <div class="motion-demo__head">
          <span>registerIcons() 运行时注册</span>
          <v-badge tone="accent">{{ registered ? '已注册' : '未注册' }}</v-badge>
        </div>
        <div class="motion-demo__custom-icon">
          <v-icon :name="customIconName" :size="32" />
          <code>&lt;v-icon name="{{ customIconName }}" :size="32" /&gt;</code>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.motion-demo__row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 14px;
}

.motion-demo__card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--vk-border);
  border-radius: var(--vk-radius-md);
  background: var(--vk-bg-surface);
}

.motion-demo__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vk-text-primary);
}

.motion-demo__preview {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.motion-demo__custom-icon {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--vk-accent);
}
</style>
