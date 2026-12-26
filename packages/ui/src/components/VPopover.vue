<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

export interface VPopoverProps {
  open?: boolean
  trigger?: 'click' | 'hover'
  placement?: 'bottom' | 'top' | 'left' | 'right'
  width?: string
}

const props = withDefaults(defineProps<VPopoverProps>(), {
  open: undefined,
  trigger: 'click',
  placement: 'bottom',
  width: '320px',
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const internalOpen = ref(false)
const panelStyle = ref<Record<string, string>>({})
let hoverTimer: ReturnType<typeof setTimeout> | null = null

const isOpen = computed(() => (props.open !== undefined ? props.open : internalOpen.value))

function setOpen(next: boolean) {
  internalOpen.value = next
  emit('update:open', next)
}

function updatePosition() {
  const el = triggerRef.value
  if (!el || typeof window === 'undefined') return
  const rect = el.getBoundingClientRect()
  const style: Record<string, string> = { maxWidth: 'calc(100vw - 24px)', width: props.width }
  if (props.placement === 'top') {
    style.left = `${Math.max(12, rect.left)}px`
    style.bottom = `${window.innerHeight - rect.top + 8}px`
  } else if (props.placement === 'left') {
    style.right = `${window.innerWidth - rect.left + 8}px`
    style.top = `${Math.max(12, rect.top)}px`
  } else if (props.placement === 'right') {
    style.left = `${rect.right + 8}px`
    style.top = `${Math.max(12, rect.top)}px`
  } else {
    style.left = `${Math.max(12, rect.left)}px`
    style.top = `${rect.bottom + 8}px`
  }
  panelStyle.value = style
}

async function openPanel() {
  updatePosition()
  setOpen(true)
  await nextTick()
  updatePosition()
}

function closePanel() {
  setOpen(false)
}

function handleTriggerClick() {
  if (props.trigger !== 'click') return
  if (isOpen.value) closePanel()
  else void openPanel()
}

function handleMouseEnter() {
  if (props.trigger !== 'hover') return
  if (hoverTimer) clearTimeout(hoverTimer)
  void openPanel()
}

function handleMouseLeave() {
  if (props.trigger !== 'hover') return
  hoverTimer = setTimeout(() => closePanel(), 120)
}

function handlePointerDown(event: PointerEvent) {
  if (!isOpen.value) return
  const target = event.target as Node | null
  if (!target) return
  if (triggerRef.value?.contains(target) || panelRef.value?.contains(target)) return
  closePanel()
}

function handleKeydown(event: KeyboardEvent) {
  if (isOpen.value && event.key === 'Escape') closePanel()
}

watch(isOpen, (val) => {
  if (val) void nextTick().then(updatePosition)
})

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (hoverTimer) clearTimeout(hoverTimer)
  if (typeof document !== 'undefined') {
    document.removeEventListener('pointerdown', handlePointerDown)
    document.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <span
    ref="triggerRef"
    style="display: inline-flex"
    @click="handleTriggerClick"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <slot name="trigger" :open="isOpen" />
  </span>
  <teleport to="body">
    <transition name="vk-popover-pop">
      <div
        v-if="isOpen"
        ref="panelRef"
        class="vk-popover"
        :style="panelStyle"
        role="dialog"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
      >
        <slot :close="closePanel" />
      </div>
    </transition>
  </teleport>
</template>
