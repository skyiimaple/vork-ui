<script setup lang="ts">
import { useToast } from 'vork-ui'

interface TokenItem {
  name: string
  desc: string
  preview?: 'color' | 'border' | 'radius' | 'shadow' | 'text'
}

interface TokenGroup {
  title: string
  items: readonly TokenItem[]
}

const toast = useToast()

const groups: readonly TokenGroup[] = [
  {
    title: '背景层级 (Surfaces)',
    items: [
      { name: '--vk-bg-canvas', desc: '主画布背景', preview: 'color' },
      { name: '--vk-bg-rail', desc: '侧栏 / 轨道背景', preview: 'color' },
      { name: '--vk-bg-surface', desc: '卡片 / 主面板背景', preview: 'color' },
      { name: '--vk-bg-elevated', desc: '浮层 / 抬升面板', preview: 'color' },
      { name: '--vk-bg-hover', desc: '悬停态背景', preview: 'color' },
      { name: '--vk-bg-code', desc: '代码块背景', preview: 'color' },
    ],
  },
  {
    title: '边框与文字 (Borders & Typography)',
    items: [
      { name: '--vk-border', desc: '标准分隔边框', preview: 'border' },
      { name: '--vk-border-subtle', desc: '次级细边框', preview: 'border' },
      { name: '--vk-border-strong', desc: '强调边框', preview: 'border' },
      { name: '--vk-text-primary', desc: '主文本色', preview: 'color' },
      { name: '--vk-text-secondary', desc: '次级文本色', preview: 'color' },
      { name: '--vk-text-muted', desc: '弱化提示文本', preview: 'color' },
    ],
  },
  {
    title: '品牌与语义色 (Brand & Semantic)',
    items: [
      { name: '--vk-accent', desc: '品牌主色', preview: 'color' },
      { name: '--vk-accent-hover', desc: '品牌悬停色', preview: 'color' },
      { name: '--vk-accent-soft', desc: '品牌浅色背景', preview: 'color' },
      { name: '--vk-info', desc: '信息状态色', preview: 'color' },
      { name: '--vk-info-soft', desc: '信息浅色背景', preview: 'color' },
      { name: '--vk-success', desc: '成功状态色', preview: 'color' },
      { name: '--vk-success-soft', desc: '成功浅色背景', preview: 'color' },
      { name: '--vk-violet', desc: 'AI / 强调紫', preview: 'color' },
      { name: '--vk-violet-soft', desc: '紫色浅色背景', preview: 'color' },
      { name: '--vk-warning', desc: '警告状态色', preview: 'color' },
      { name: '--vk-warning-soft', desc: '警告浅色背景', preview: 'color' },
      { name: '--vk-danger', desc: '危险状态色', preview: 'color' },
      { name: '--vk-danger-soft', desc: '危险浅色背景', preview: 'color' },
    ],
  },
  {
    title: '圆角与阴影 (Radius & Elevation)',
    items: [
      { name: '--vk-radius-sm', desc: '小圆角 6px', preview: 'radius' },
      { name: '--vk-radius-md', desc: '中圆角 10px', preview: 'radius' },
      { name: '--vk-radius-lg', desc: '大圆角 14px', preview: 'radius' },
      { name: '--vk-radius-xl', desc: '超大圆角 18px', preview: 'radius' },
      { name: '--vk-radius-full', desc: '全圆角 9999px', preview: 'radius' },
      { name: '--vk-shadow-xs', desc: '极浅阴影', preview: 'shadow' },
      { name: '--vk-shadow-sm', desc: '轻阴影', preview: 'shadow' },
      { name: '--vk-shadow-md', desc: '中阴影', preview: 'shadow' },
      { name: '--vk-shadow-lg', desc: '强浮层阴影', preview: 'shadow' },
    ],
  },
  {
    title: '布局尺寸 (Layout Dimensions)',
    items: [
      { name: '--vk-topbar-height', desc: '顶栏高度 54px', preview: 'text' },
      { name: '--vk-sidebar-width', desc: '侧栏展开宽度 224px', preview: 'text' },
      { name: '--vk-sidebar-rail-width', desc: '侧栏图标轨宽度 64px', preview: 'text' },
    ],
  },
]

function swatchStyle(item: TokenItem): Record<string, string> {
  if (item.preview === 'border') {
    return {
      background: 'var(--vk-bg-canvas)',
      border: `2px solid var(${item.name})`,
    }
  }
  if (item.preview === 'radius') {
    return {
      background: 'var(--vk-accent-soft)',
      border: '1.5px solid var(--vk-accent)',
      borderRadius: `var(${item.name})`,
    }
  }
  if (item.preview === 'shadow') {
    return {
      background: 'var(--vk-bg-surface)',
      boxShadow: `var(${item.name})`,
    }
  }
  if (item.preview === 'text') {
    return {
      background: 'var(--vk-bg-rail)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }
  }
  return {
    background: `var(${item.name})`,
  }
}

async function copyToken(name: string) {
  const value = `var(${name})`
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  }
  toast.success(`已复制 ${value}`)
}
</script>

<template>
  <client-only>
    <div class="vp-raw">
      <section v-for="group in groups" :key="group.title" class="token-section">
        <h3 class="token-section__title">{{ group.title }}</h3>
        <div class="token-grid">
          <button
            v-for="item in group.items"
            :key="item.name"
            type="button"
            class="token-card"
            :title="`点击复制 var(${item.name})`"
            @click="copyToken(item.name)"
          >
            <span class="token-card__swatch" :style="swatchStyle(item)">
              <span v-if="item.preview === 'text'" class="token-card__px">px</span>
            </span>
            <span class="token-card__meta">
              <div class="token-card__name">{{ item.name }}</div>
              <div class="token-card__desc">{{ item.desc }}</div>
            </span>
          </button>
        </div>
      </section>
    </div>
  </client-only>
</template>

<style scoped>
.token-card__px {
  font-family: var(--vk-font-mono);
  font-size: 11px;
  color: var(--vk-accent);
  font-weight: 600;
}
</style>
