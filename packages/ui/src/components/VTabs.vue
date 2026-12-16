<script setup lang="ts">
import VIcon from '../icons/VIcon.vue'

export type TabValue = string | number

export interface VTabItem {
  label: string
  value: TabValue
  icon?: string
  disabled?: boolean
  badge?: string | number
}

export interface VTabsProps {
  modelValue: TabValue
  items: readonly VTabItem[]
  variant?: 'line' | 'pill'
}

withDefaults(defineProps<VTabsProps>(), {
  variant: 'line',
})

const emit = defineEmits<{
  'update:modelValue': [value: TabValue]
  change: [value: TabValue]
}>()

function select(item: VTabItem) {
  if (item.disabled) return
  emit('update:modelValue', item.value)
  emit('change', item.value)
}
</script>

<template>
  <div class="vk-tabs">
    <div class="vk-tabs__list" :class="`vk-tabs__list--${variant}`" role="tablist">
      <button
        v-for="item in items"
        :key="String(item.value)"
        type="button"
        role="tab"
        class="vk-tabs__tab"
        :class="{ 'vk-tabs__tab--active': modelValue === item.value }"
        :aria-selected="modelValue === item.value"
        :disabled="item.disabled"
        @click="select(item)"
      >
        <v-icon v-if="item.icon" :name="item.icon" :size="15" />
        <span>{{ item.label }}</span>
        <span v-if="item.badge !== undefined" class="vk-segmented__count">{{ item.badge }}</span>
      </button>
    </div>
    <div v-if="$slots.default" role="tabpanel">
      <slot />
    </div>
  </div>
</template>
