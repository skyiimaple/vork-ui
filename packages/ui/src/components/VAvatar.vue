<script setup lang="ts">
import { computed, ref, watch } from 'vue'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type AvatarShape = 'circle' | 'rounded'
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline'

export interface VAvatarProps {
  name?: string
  src?: string
  alt?: string
  size?: AvatarSize | number
  shape?: AvatarShape
  color?: string
  status?: AvatarStatus
}

const props = withDefaults(defineProps<VAvatarProps>(), {
  name: '',
  src: '',
  alt: '',
  size: 'md',
  shape: 'circle',
  color: '',
  status: undefined,
})

const PALETTE = [
  '#f97316',
  '#0284c7',
  '#059669',
  '#7c3aed',
  '#d97706',
  '#e11d48',
  '#0d9488',
  '#4f46e5',
] as const

const imageFailed = ref(false)

watch(
  () => props.src,
  () => {
    imageFailed.value = false
  },
)

const showImage = computed(() => Boolean(props.src) && !imageFailed.value)

const initials = computed(() => {
  const raw = props.name.trim()
  if (!raw) return '?'
  const parts = raw.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0]!.charAt(0)}${parts[1]!.charAt(0)}`.toUpperCase()
  }
  return raw.slice(0, 2).toUpperCase()
})

const resolvedColor = computed<string>(() => {
  if (props.color) return props.color
  const seed = props.name.trim() || 'vork'
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  }
  return PALETTE[hash % PALETTE.length] ?? '#f97316'
})

const isPresetSize = computed(() => typeof props.size === 'string')

const rootStyle = computed<Record<string, string>>(() => {
  const style: Record<string, string> = {}
  if (typeof props.size === 'number') {
    style.width = `${props.size}px`
    style.height = `${props.size}px`
    style.fontSize = `${Math.max(10, Math.round(props.size * 0.4))}px`
  }
  if (!showImage.value) {
    style.backgroundColor = resolvedColor.value
  }
  return style
})

const ariaLabel = computed(() => props.alt || props.name || '用户头像')
</script>

<template>
  <span
    class="vk-avatar"
    :class="[
      isPresetSize ? `vk-avatar--${size}` : undefined,
      `vk-avatar--${shape}`,
    ]"
    :style="rootStyle"
    :title="name || alt || undefined"
    role="img"
    :aria-label="ariaLabel"
  >
    <img
      v-if="showImage"
      :src="src"
      :alt="ariaLabel"
      class="vk-avatar__img"
      loading="lazy"
      @error="imageFailed = true"
    />
    <span v-else class="vk-avatar__initials">{{ initials }}</span>
    <span
      v-if="status"
      class="vk-avatar__status"
      :class="`vk-avatar__status--${status}`"
      :aria-label="status"
    />
  </span>
</template>
