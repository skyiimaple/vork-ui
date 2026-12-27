<script setup lang="ts">
import { ref } from 'vue'
import { VAvatar, VAvatarGroup, VBadge, type VAvatarItem } from 'vork-ui'

const lastAction = ref('点击头像组中的成员或 +N 溢出徽章查看事件回调')

const inlineSvgAvatar = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#6366f1"/><circle cx="32" cy="24" r="12" fill="#e0e7ff"/><path d="M12 58c4-12 14-18 20-18s16 6 20 18" fill="#e0e7ff"/></svg>',
)}`

const members: VAvatarItem[] = [
  { id: '1', name: 'Maple Lin', status: 'online' },
  { id: '2', name: '林知夏', status: 'busy' },
  { id: '3', name: 'Alex Chen', src: inlineSvgAvatar, status: 'away' },
  { id: '4', name: '苏禾', color: '#0ea5e9', status: 'online' },
  { id: '5', name: 'Grace Wu', status: 'offline' },
  { id: '6', name: '周屿', color: '#8b5cf6' },
]

function onSelect(item: VAvatarItem) {
  lastAction.value = `选中成员：${item.name}（id: ${item.id}）`
}

function onOverflow(hidden: readonly VAvatarItem[]) {
  lastAction.value = `折叠成员（${hidden.length} 人）：${hidden.map((m) => m.name).join('、')}`
}
</script>

<template>
  <div class="avatar-demo">
    <div class="avatar-demo__section">
      <span class="avatar-demo__label">尺寸与形状</span>
      <div class="avatar-demo__row">
        <v-avatar name="Maple Lin" size="xs" />
        <v-avatar name="Maple Lin" size="sm" />
        <v-avatar name="林知夏" size="md" />
        <v-avatar name="Alex Chen" size="lg" />
        <v-avatar name="Vork UI" size="xl" shape="rounded" />
        <v-avatar name="Custom" :size="44" shape="rounded" color="#0d9488" />
      </div>
    </div>

    <div class="avatar-demo__section">
      <span class="avatar-demo__label">图片、失败回退与在线状态</span>
      <div class="avatar-demo__row">
        <v-avatar name="SVG 图" :src="inlineSvgAvatar" size="lg" status="online" />
        <v-avatar name="苏禾" size="lg" status="busy" />
        <v-avatar name="Grace Wu" size="lg" status="away" />
        <v-avatar name="离线成员" size="lg" status="offline" />
      </div>
    </div>

    <div class="avatar-demo__section">
      <span class="avatar-demo__label">头像组与溢出折叠（max=4）</span>
      <div class="avatar-demo__row">
        <v-avatar-group
          :items="members"
          :max="4"
          size="md"
          @select="onSelect"
          @overflow-click="onOverflow"
        />
        <v-badge tone="info">{{ lastAction }}</v-badge>
      </div>
    </div>
  </div>
</template>

<style scoped>
.avatar-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.avatar-demo__section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.avatar-demo__label {
  font-size: 12px;
  font-weight: 500;
  color: var(--vork-text-muted);
}

.avatar-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
</style>
