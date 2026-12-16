<script setup lang="ts">
export interface VSkeletonProps {
  variant?: 'text' | 'rect' | 'circle'
  lines?: number
  width?: string
  height?: string
}

withDefaults(defineProps<VSkeletonProps>(), {
  variant: 'text',
  lines: 1,
})
</script>

<template>
  <div v-if="variant === 'text'" class="vk-field">
    <div
      v-for="idx in lines"
      :key="idx"
      class="vk-skeleton"
      :style="{
        width: width ?? (lines > 1 && idx === lines ? '68%' : '100%'),
        height: height ?? '14px',
      }"
    />
  </div>
  <div
    v-else
    class="vk-skeleton"
    :class="{ 'vk-skeleton--circle': variant === 'circle' }"
    :style="{
      width: width ?? (variant === 'circle' ? '36px' : '100%'),
      height: height ?? (variant === 'circle' ? '36px' : '80px'),
    }"
  />
</template>
