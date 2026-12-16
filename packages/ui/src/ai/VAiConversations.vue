<script setup lang="ts">
import { computed } from 'vue'
import VButton from '../components/VButton.vue'
import VIconButton from '../components/VIconButton.vue'
import VIcon from '../icons/VIcon.vue'

export interface VAiConversationItem {
  id: string
  title: string
  preview?: string
  group?: string
  updatedAt?: string
  pinned?: boolean
}

export interface VAiConversationsProps {
  items: readonly VAiConversationItem[]
  activeId?: string | null
  showCreate?: boolean
  createText?: string
  emptyText?: string
  deletable?: boolean
  pinnable?: boolean
}

const props = withDefaults(defineProps<VAiConversationsProps>(), {
  activeId: null,
  showCreate: true,
  createText: '新建对话',
  emptyText: '暂无历史会话',
  deletable: true,
  pinnable: false,
})

const emit = defineEmits<{
  'update:activeId': [id: string]
  select: [item: VAiConversationItem]
  create: []
  delete: [item: VAiConversationItem]
  pin: [item: VAiConversationItem]
}>()

const groupedItems = computed(() => {
  const groups = new Map<string, VAiConversationItem[]>()
  for (const item of props.items) {
    const key = item.pinned ? '置顶会话' : (item.group ?? '')
    const list = groups.get(key)
    if (list) list.push(item)
    else groups.set(key, [item])
  }
  return Array.from(groups.entries()).map(([label, entries]) => ({ label, entries }))
})

function handleSelect(item: VAiConversationItem) {
  emit('update:activeId', item.id)
  emit('select', item)
}
</script>

<template>
  <aside class="vk-ai-conv" aria-label="会话列表">
    <slot name="header">
      <v-button
        v-if="showCreate"
        variant="outline"
        icon="message-square-plus"
        block
        @click="emit('create')"
      >
        {{ createText }}
      </v-button>
    </slot>

    <div v-if="!items.length" class="vk-ai-conv__empty">{{ emptyText }}</div>

    <div v-else class="vk-ai-conv__groups">
      <div v-for="group in groupedItems" :key="group.label || '__default'">
        <div v-if="group.label" class="vk-ai-conv__group-label">{{ group.label }}</div>
        <div class="vk-ai-conv__items" role="listbox" aria-label="会话条目">
          <div
            v-for="item in group.entries"
            :key="item.id"
            class="vk-ai-conv__item"
            :class="{ 'vk-ai-conv__item--active': activeId === item.id }"
          >
            <button
              type="button"
              role="option"
              class="vk-ai-conv__select"
              :aria-selected="activeId === item.id"
              @click="handleSelect(item)"
            >
              <v-icon :name="item.pinned ? 'pin' : 'message-square'" :size="14" />
              <span class="vk-ai-conv__text">
                <div class="vk-ai-conv__title">{{ item.title }}</div>
                <div v-if="item.preview" class="vk-ai-conv__preview">{{ item.preview }}</div>
              </span>
            </button>

            <div v-if="$slots['item-actions'] || pinnable || deletable" class="vk-ai-conv__actions">
              <slot name="item-actions" :item="item">
                <v-icon-button
                  v-if="pinnable"
                  icon="pin"
                  :label="item.pinned ? '取消置顶' : '置顶会话'"
                  size="sm"
                  @click.stop="emit('pin', item)"
                />
                <v-icon-button
                  v-if="deletable"
                  icon="trash-2"
                  label="删除会话"
                  size="sm"
                  @click.stop="emit('delete', item)"
                />
              </slot>
            </div>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>
