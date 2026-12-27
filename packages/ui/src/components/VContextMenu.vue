<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import VIcon from '../icons/VIcon.vue'

export interface VContextMenuItem {
  key: string
  label?: string
  icon?: string
  shortcut?: string
  danger?: boolean
  disabled?: boolean
  separator?: boolean
}

export interface VContextMenuProps {
  items: readonly VContextMenuItem[]
  disabled?: boolean
}

const props = withDefaults(defineProps<VContextMenuProps>(), {
  disabled: false,
})

const emit = defineEmits<{
  select: [key: string, item: VContextMenuItem]
  open: [coords: { x: number; y: number }]
  close: []
}>()

const menuRef = ref<HTMLElement | null>(null)
const open = ref(false)
const coords = ref({ x: 0, y: 0 })
const menuStyle = ref<Record<string, string>>({})

function clampPosition(x: number, y: number) {
  if (typeof window === 'undefined') {
    menuStyle.value = { left: `${x}px`, top: `${y}px` }
    return
  }
  const rect = menuRef.value?.getBoundingClientRect()
  const menuW = rect?.width ?? 188
  const menuH = rect?.height ?? 160
  const maxX = Math.max(8, window.innerWidth - menuW - 8)
  const maxY = Math.max(8, window.innerHeight - menuH - 8)
  menuStyle.value = {
    left: `${Math.min(Math.max(8, x), maxX)}px`,
    top: `${Math.min(Math.max(8, y), maxY)}px`,
  }
}

async function openAt(x: number, y: number) {
  if (props.disabled) return
  coords.value = { x, y }
  clampPosition(x, y)
  open.value = true
  emit('open', { x, y })
  await nextTick()
  clampPosition(x, y)
}

function close() {
  if (!open.value) return
  open.value = false
  emit('close')
}

function handleContextMenu(event: MouseEvent) {
  if (props.disabled) return
  event.preventDefault()
  void openAt(event.clientX, event.clientY)
}

function choose(item: VContextMenuItem) {
  if (item.disabled || item.separator) return
  emit('select', item.key, item)
  close()
}

function handlePointerDown(event: PointerEvent) {
  if (!open.value) return
  const target = event.target as Node | null
  if (target && menuRef.value?.contains(target)) return
  close()
}

function handleKeydown(event: KeyboardEvent) {
  if (open.value && event.key === 'Escape') close()
}

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('pointerdown', handlePointerDown)
    document.removeEventListener('keydown', handleKeydown)
  }
})

defineExpose({ openAt, close, open })
</script>

<template>
  <div class="vk-context-trigger" @contextmenu="handleContextMenu">
    <slot :open="open" :open-at="openAt" :close="close" />
  </div>
  <teleport to="body">
    <transition name="vk-popover-pop">
      <div v-if="open" ref="menuRef" class="vk-menu vk-context-menu" role="menu" :style="menuStyle">
        <template v-for="item in items" :key="item.key">
          <div v-if="item.separator" class="vk-menu__sep" role="separator" />
          <button
            v-else
            type="button"
            role="menuitem"
            class="vk-menu__item"
            :class="{ 'vk-menu__item--danger': item.danger }"
            :disabled="item.disabled"
            @click="choose(item)"
          >
            <v-icon v-if="item.icon" :name="item.icon" :size="15" />
            <span class="vk-context-menu__label">{{ item.label }}</span>
            <kbd v-if="item.shortcut" class="vk-context-menu__kbd">{{ item.shortcut }}</kbd>
          </button>
        </template>
      </div>
    </transition>
  </teleport>
</template>
