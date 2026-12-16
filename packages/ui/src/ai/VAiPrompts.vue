<script setup lang="ts">
import VBadge from '../components/VBadge.vue'
import VIcon from '../icons/VIcon.vue'

export interface VAiPromptItem {
  id: string
  label: string
  prompt?: string
  description?: string
  icon?: string
  badge?: string
  disabled?: boolean
}

export interface VAiPromptsProps {
  items: readonly VAiPromptItem[]
  title?: string
  layout?: 'grid' | 'list' | 'wrap'
}

withDefaults(defineProps<VAiPromptsProps>(), {
  layout: 'grid',
})

const emit = defineEmits<{
  select: [item: VAiPromptItem]
}>()

function onSelect(item: VAiPromptItem) {
  if (item.disabled) return
  emit('select', item)
}
</script>

<template>
  <section class="vk-ai-prompts" :aria-label="title || '推荐提示词'">
    <div v-if="title" class="vk-ai-prompts__title">{{ title }}</div>

    <div :class="`vk-ai-prompts__list--${layout}`">
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        class="vk-ai-prompts__item"
        :disabled="item.disabled"
        @click="onSelect(item)"
      >
        <v-icon v-if="item.icon" :name="item.icon" :size="16" class="vk-ai-prompts__icon" />
        <span class="vk-ai-prompts__content">
          <span class="vk-ai-prompts__label">
            <span>{{ item.label }}</span>
            <v-badge v-if="item.badge" tone="accent">{{ item.badge }}</v-badge>
          </span>
          <div v-if="item.description && layout !== 'wrap'" class="vk-ai-prompts__desc">
            {{ item.description }}
          </div>
        </span>
      </button>
    </div>
  </section>
</template>
