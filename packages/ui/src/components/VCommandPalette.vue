<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import VIcon from '../icons/VIcon.vue'
import VInput from './VInput.vue'

export interface VCommandItem {
  id: string
  label: string
  group?: string
  description?: string
  icon?: string
  shortcut?: string
  keywords?: readonly string[]
}

export interface VCommandPaletteProps {
  open?: boolean
  items: readonly VCommandItem[]
  placeholder?: string
  emptyText?: string
  enableShortcut?: boolean
}

const props = withDefaults(defineProps<VCommandPaletteProps>(), {
  open: undefined,
  placeholder: '输入命令或搜索关键词…',
  emptyText: '没有匹配的命令',
  enableShortcut: true,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
  select: [item: VCommandItem]
}>()

const internalOpen = ref(false)
const query = ref('')
const activeIndex = ref(0)
const searchRef = ref<InstanceType<typeof VInput> | null>(null)

const isOpen = computed(() => (props.open !== undefined ? props.open : internalOpen.value))

function setOpen(next: boolean) {
  internalOpen.value = next
  emit('update:open', next)
}

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return props.items
  return props.items.filter((item) => {
    const haystack = [
      item.label,
      item.group ?? '',
      item.description ?? '',
      ...(item.keywords ?? []),
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
})

const grouped = computed(() => {
  const map = new Map<string, { item: VCommandItem; flatIndex: number }[]>()
  filteredItems.value.forEach((item, flatIndex) => {
    const key = item.group ?? '快捷操作'
    const arr = map.get(key) ?? []
    arr.push({ item, flatIndex })
    map.set(key, arr)
  })
  return Array.from(map.entries())
})

watch(filteredItems, () => {
  activeIndex.value = 0
})

watch(isOpen, async (val) => {
  if (val) {
    query.value = ''
    activeIndex.value = 0
    await nextTick()
    searchRef.value?.focus()
  }
})

function selectItem(item: VCommandItem) {
  emit('select', item)
  setOpen(false)
}

function handleWindowKeydown(event: KeyboardEvent) {
  if (
    props.enableShortcut &&
    (event.key === 'k' || event.key === 'K') &&
    (event.metaKey || event.ctrlKey) &&
    !event.altKey
  ) {
    event.preventDefault()
    setOpen(!isOpen.value)
    return
  }
  if (!isOpen.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    setOpen(false)
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (filteredItems.value.length) {
      activeIndex.value = (activeIndex.value + 1) % filteredItems.value.length
    }
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (filteredItems.value.length) {
      activeIndex.value =
        (activeIndex.value - 1 + filteredItems.value.length) % filteredItems.value.length
    }
  } else if (event.key === 'Enter') {
    event.preventDefault()
    const target = filteredItems.value[activeIndex.value]
    if (target) selectItem(target)
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') window.addEventListener('keydown', handleWindowKeydown)
})

onUnmounted(() => {
  if (typeof window !== 'undefined') window.removeEventListener('keydown', handleWindowKeydown)
})
</script>

<template>
  <teleport to="body">
    <transition name="vk-modal-fade">
      <div
        v-if="isOpen"
        class="vk-overlay-mask"
        @click="$event.target === $event.currentTarget && setOpen(false)"
      >
        <div class="vk-modal vk-modal--md" role="dialog" aria-modal="true" aria-label="命令面板">
          <div class="vk-command__search">
            <v-input
              ref="searchRef"
              v-model="query"
              prefix-icon="search"
              :placeholder="placeholder"
              clearable
            />
          </div>
          <div class="vk-command__list" role="listbox">
            <template v-if="grouped.length">
              <div v-for="[groupName, entries] in grouped" :key="groupName">
                <div class="vk-command__group">{{ groupName }}</div>
                <button
                  v-for="entry in entries"
                  :key="entry.item.id"
                  type="button"
                  role="option"
                  class="vk-command__item"
                  :class="{ 'vk-command__item--active': entry.flatIndex === activeIndex }"
                  :aria-selected="entry.flatIndex === activeIndex"
                  @click="selectItem(entry.item)"
                >
                  <span style="display: inline-flex; align-items: center; gap: 8px; min-width: 0">
                    <v-icon v-if="entry.item.icon" :name="entry.item.icon" :size="15" />
                    <span>{{ entry.item.label }}</span>
                    <span
                      v-if="entry.item.description"
                      style="color: var(--vk-text-muted); font-size: 12px"
                    >
                      {{ entry.item.description }}
                    </span>
                  </span>
                  <kbd v-if="entry.item.shortcut" class="vk-tooltip__kbd">
                    {{ entry.item.shortcut }}
                  </kbd>
                </button>
              </div>
            </template>
            <div v-else class="vk-select__empty">{{ emptyText }}</div>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>
