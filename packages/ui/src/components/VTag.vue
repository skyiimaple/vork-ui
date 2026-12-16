<script setup lang="ts">
import VIcon from '../icons/VIcon.vue'

export interface VTagProps {
  icon?: string
  closable?: boolean
  selected?: boolean
  clickable?: boolean
}

withDefaults(defineProps<VTagProps>(), {
  closable: false,
  selected: false,
  clickable: false,
})

const emit = defineEmits<{
  close: []
  click: []
}>()
</script>

<template>
  <span
    class="vk-tag"
    :class="{ 'vk-tag--selected': selected, 'vk-tag--clickable': clickable }"
    :role="clickable ? 'button' : undefined"
    :tabindex="clickable ? 0 : undefined"
    @click="clickable ? emit('click') : undefined"
    @keydown.enter.prevent="clickable ? emit('click') : undefined"
  >
    <v-icon v-if="icon" :name="icon" :size="12" />
    <slot />
    <button
      v-if="closable"
      type="button"
      class="vk-tag__close"
      aria-label="移除标签"
      @click.stop="emit('close')"
    >
      <v-icon name="x" :size="12" />
    </button>
  </span>
</template>
