<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import VIcon from '../icons/VIcon.vue'

export interface VDropdownItem {
  key: string
  label?: string
  icon?: string
  danger?: boolean
  disabled?: boolean
  separator?: boolean
}

export interface VDropdownProps {
  items: readonly VDropdownItem[]
  align?: 'start' | 'end'
}

const props = withDefaults(defineProps<VDropdownProps>(), {
  align: 'start',
})

const emit = defineEmits<{
  select: [key: string, item: VDropdownItem]
}>()

const triggerRef = ref<HTMLElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const open = ref(false)
const menuStyle = ref<Record<string, string>>({})

function updatePosition() {
  const el = triggerRef.value
  if (!el || typeof window === 'undefined') return
  const rect = el.getBoundingClientRect()
  menuStyle.value =
    props.align === 'end'
      ? { top: `${rect.bottom + 4}px`, right: `${Math.max(8, window.innerWidth - rect.right)}px` }
      : { top: `${rect.bottom + 4}px`, left: `${Math.max(8, rect.left)}px` }
}

async function toggle() {
  if (!open.value) {
    updatePosition()
    open.value = true
    await nextTick()
    updatePosition()
  } else {
    open.value = false
  }
}

function choose(item: VDropdownItem) {
  if (item.disabled || item.separator) return
  emit('select', item.key, item)
  open.value = false
}

function handlePointerDown(event: PointerEvent) {
  if (!open.value) return
  const target = event.target as Node | null
  if (!target) return
  if (triggerRef.value?.contains(target) || menuRef.value?.contains(target)) return
  open.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (open.value && event.key === 'Escape') open.value = false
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
</script>

<template>
  <span ref="triggerRef" style="display: inline-flex" @click="toggle">
    <slot name="trigger" :open="open" />
  </span>
  <teleport to="body">
    <transition name="vk-popover-pop">
      <div v-if="open" ref="menuRef" class="vk-menu" role="menu" :style="menuStyle">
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
            <span>{{ item.label }}</span>
          </button>
        </template>
      </div>
    </transition>
  </teleport>
</template>
