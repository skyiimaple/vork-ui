<script setup lang="ts">
import VIcon from '../icons/VIcon.vue'

export interface VEmptyStateProps {
  icon?: string
  title?: string
  description?: string
}

withDefaults(defineProps<VEmptyStateProps>(), {
  icon: 'search',
  title: '暂无内容',
})
</script>

<template>
  <div class="vk-empty">
    <v-icon :name="icon" :size="28" />
    <h4 class="vk-empty__title">{{ title }}</h4>
    <p v-if="description" class="vk-empty__desc">{{ description }}</p>
    <div v-if="$slots.action">
      <slot name="action" />
    </div>
  </div>
</template>
