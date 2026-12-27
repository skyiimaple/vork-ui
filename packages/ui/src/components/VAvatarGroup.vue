<script setup lang="ts">
import { computed } from 'vue'
import VAvatar, { type AvatarStatus } from './VAvatar.vue'

export interface VAvatarItem {
  id: string
  name: string
  src?: string
  color?: string
  status?: AvatarStatus
}

export interface VAvatarGroupProps {
  items: readonly VAvatarItem[]
  max?: number
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number
  shape?: 'circle' | 'rounded'
}

const props = withDefaults(defineProps<VAvatarGroupProps>(), {
  max: 4,
  size: 'sm',
  shape: 'circle',
})

const emit = defineEmits<{
  select: [item: VAvatarItem]
  'overflow-click': [hiddenItems: readonly VAvatarItem[]]
}>()

const visibleItems = computed(() =>
  props.max > 0 ? props.items.slice(0, props.max) : props.items,
)

const hiddenItems = computed(() =>
  props.max > 0 ? props.items.slice(props.max) : [],
)

const overflowTitle = computed(() =>
  hiddenItems.value.map((item) => item.name).join('、'),
)

const overflowStyle = computed<Record<string, string>>(() => {
  const style: Record<string, string> = {}
  if (typeof props.size === 'number') {
    style.width = `${props.size}px`
    style.height = `${props.size}px`
    style.fontSize = `${Math.max(10, Math.round(props.size * 0.36))}px`
  }
  return style
})
</script>

<template>
  <div class="vk-avatar-group" role="group" aria-label="成员头像列表">
    <button
      v-for="item in visibleItems"
      :key="item.id"
      type="button"
      class="vk-avatar-group__item"
      @click="emit('select', item)"
    >
      <v-avatar
        :name="item.name"
        :src="item.src"
        :color="item.color"
        :status="item.status"
        :size="size"
        :shape="shape"
      />
    </button>
    <button
      v-if="hiddenItems.length > 0"
      type="button"
      class="vk-avatar-group__more"
      :class="[
        typeof size === 'string' ? `vk-avatar--${size}` : undefined,
        `vk-avatar--${shape}`,
      ]"
      :style="overflowStyle"
      :title="overflowTitle"
      :aria-label="`另外 ${hiddenItems.length} 位成员`"
      @click="emit('overflow-click', hiddenItems)"
    >
      +{{ hiddenItems.length }}
    </button>
  </div>
</template>
