<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import VIcon from '../icons/VIcon.vue'

export type LikeIconType = 'heart' | 'thumbs-up'
export type LikeButtonSize = 'sm' | 'md' | 'lg'
export type LikeButtonVariant = 'pill' | 'outline' | 'ghost'

export interface VLikeButtonProps {
  liked?: boolean
  count?: number
  icon?: LikeIconType
  label?: string
  size?: LikeButtonSize
  variant?: LikeButtonVariant
  loading?: boolean
  disabled?: boolean
  showCount?: boolean
}

const props = withDefaults(defineProps<VLikeButtonProps>(), {
  liked: false,
  count: 0,
  icon: 'heart',
  size: 'md',
  variant: 'pill',
  loading: false,
  disabled: false,
  showCount: true,
})

const emit = defineEmits<{
  'update:liked': [value: boolean]
  toggle: [payload: { liked: boolean; count: number }]
}>()

const justLiked = ref(false)
let popTimer: ReturnType<typeof setTimeout> | null = null

const formattedCount = computed(() => {
  const safe = Math.max(0, props.count)
  if (safe >= 1000) {
    const val = (safe / 1000).toFixed(1)
    return `${val.endsWith('.0') ? val.slice(0, -2) : val}k`
  }
  return String(safe)
})

const iconSize = computed(() => (props.size === 'sm' ? 14 : props.size === 'lg' ? 18 : 16))

const ariaLabel = computed(() => {
  const base = props.label ?? (props.liked ? '取消点赞' : '点赞')
  return props.showCount ? `${base}（${props.count}）` : base
})

function handleClick() {
  if (props.disabled || props.loading) return
  const nextLiked = !props.liked
  const nextCount = Math.max(0, props.count + (nextLiked ? 1 : -1))
  if (nextLiked) {
    justLiked.value = false
    if (popTimer) clearTimeout(popTimer)
    justLiked.value = true
    popTimer = setTimeout(() => {
      justLiked.value = false
    }, 320)
  }
  emit('update:liked', nextLiked)
  emit('toggle', { liked: nextLiked, count: nextCount })
}

onUnmounted(() => {
  if (popTimer) clearTimeout(popTimer)
})
</script>

<template>
  <button
    type="button"
    class="vk-like"
    :class="[
      `vk-like--${size}`,
      `vk-like--${variant}`,
      `vk-like--${icon}`,
      {
        'vk-like--active': liked,
        'vk-like--pop': justLiked,
      },
    ]"
    :aria-pressed="liked"
    :aria-label="ariaLabel"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <v-icon :name="icon" :size="iconSize" class="vk-like__icon" />
    <span v-if="label" class="vk-like__label">{{ label }}</span>
    <span v-if="showCount" class="vk-like__count">{{ formattedCount }}</span>
  </button>
</template>
