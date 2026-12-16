<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import VIcon from '../icons/VIcon.vue'

export interface VCollapsibleProps {
  open?: boolean
  defaultOpen?: boolean
  title?: string
  triggerAriaLabel?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<VCollapsibleProps>(), {
  open: undefined,
  defaultOpen: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const internalOpen = ref(props.defaultOpen)
watch(
  () => props.open,
  (val) => {
    if (val !== undefined) internalOpen.value = val
  },
)

const isOpen = computed(() => (props.open !== undefined ? props.open : internalOpen.value))

function toggle() {
  if (props.disabled) return
  const next = !isOpen.value
  internalOpen.value = next
  emit('update:open', next)
}
</script>

<template>
  <div class="vk-collapsible">
    <button
      type="button"
      class="vk-collapsible__trigger"
      :aria-expanded="isOpen"
      :aria-label="triggerAriaLabel"
      :disabled="disabled"
      @click="toggle"
    >
      <slot name="trigger" :open="isOpen">
        <span>{{ title }}</span>
      </slot>
      <v-icon
        name="chevron-down"
        :size="15"
        class="vk-collapsible__chevron"
        :class="{ 'vk-collapsible__chevron--open': isOpen }"
      />
    </button>
    <div v-if="isOpen" class="vk-collapsible__content">
      <slot />
    </div>
  </div>
</template>
