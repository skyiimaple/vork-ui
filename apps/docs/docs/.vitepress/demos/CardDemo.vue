<script setup lang="ts">
import { VButton, VCard, VStatCard, useToast } from 'vork-ui'

const toast = useToast()
</script>

<template>
  <div class="card-demo">
    <div class="card-demo__stats">
      <v-stat-card
        label="内置组件数"
        value="39"
        delta="+100% 零依赖"
        delta-tone="success"
        icon="package"
        hint="仅依赖 Vue 3.5+"
      />
      <v-stat-card
        label="静态 SVG 图标"
        value="139+"
        delta="纯 VNode 渲染"
        delta-tone="accent"
        icon="palette"
        hint="支持自定义 registerIcons"
      />
      <v-stat-card
        label="动效 SVG 资产"
        value="8"
        delta="ID 作用域隔离"
        delta-tone="violet"
        icon="sparkles"
        hint="白名单 XSS 消毒"
      />
    </div>

    <v-card
      title="Warm Studio × Obsidian 卡片容器"
      subtitle="支持 #header、#actions 与 #footer 插槽，以及 hoverable 悬停高亮"
      hoverable
    >
      <template #actions>
        <v-button size="sm" variant="outline" icon="settings" @click="toast.info('打开卡片配置')">
          配置
        </v-button>
      </template>

      <p class="card-demo__text">
        <code>VCard</code> 基于 <code>--vk-bg-surface</code> 与 <code>--vk-border</code> 构建， 内置
        <code>none / sm / md / lg</code> 四档内边距，适配列表页、详情卡与表单分组。
      </p>

      <template #footer>
        <div class="card-demo__footer">
          <span class="card-demo__meta">最近更新：2 分钟前</span>
          <v-button size="sm" variant="primary" @click="toast.success('已应用更改')">
            保存卡片
          </v-button>
        </div>
      </template>
    </v-card>
  </div>
</template>

<style scoped>
.card-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-demo__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
}

.card-demo__text {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--vk-text-secondary);
}

.card-demo__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.card-demo__meta {
  font-size: 12px;
  color: var(--vk-text-muted);
}
</style>
