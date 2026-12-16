<script setup lang="ts">
export interface VCardProps {
  title?: string
  subtitle?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hoverable?: boolean
}

withDefaults(defineProps<VCardProps>(), {
  padding: 'md',
  hoverable: false,
})
</script>

<template>
  <section class="vk-card" :class="{ 'vk-card--hoverable': hoverable }">
    <header v-if="title || subtitle || $slots.header || $slots.actions" class="vk-card__header">
      <slot name="header">
        <div>
          <h3 v-if="title" class="vk-card__title">{{ title }}</h3>
          <p v-if="subtitle" class="vk-card__subtitle">{{ subtitle }}</p>
        </div>
      </slot>
      <div v-if="$slots.actions">
        <slot name="actions" />
      </div>
    </header>
    <div :class="`vk-card__body--${padding}`">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="vk-card__footer">
      <slot name="footer" />
    </footer>
  </section>
</template>
