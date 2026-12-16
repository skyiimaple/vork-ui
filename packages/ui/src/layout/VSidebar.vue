<script setup lang="ts">
export interface VSidebarProps {
  collapsed?: boolean
}

withDefaults(defineProps<VSidebarProps>(), {
  collapsed: false,
})
</script>

<template>
  <div class="vk-sidebar">
    <div v-if="$slots.brand" class="vk-sidebar__brand">
      <slot name="brand" :collapsed="collapsed" />
    </div>
    <nav class="vk-sidebar__body" aria-label="侧边导航">
      <slot :collapsed="collapsed" />
    </nav>
    <div v-if="$slots.footer" class="vk-sidebar__footer">
      <slot name="footer" :collapsed="collapsed" />
    </div>
  </div>
</template>
