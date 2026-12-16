<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import VIcon from '../icons/VIcon.vue'

export type CollapseMode = 'hidden' | 'rail'

export interface VAppShellProps {
  collapsed?: boolean
  defaultCollapsed?: boolean
  collapseMode?: CollapseMode
  storageKey?: string
  sidebarWidth?: number
  railWidth?: number
  topbarHeight?: number
  enableShortcut?: boolean
  mobileOpen?: boolean
}

const props = withDefaults(defineProps<VAppShellProps>(), {
  collapsed: undefined,
  defaultCollapsed: false,
  collapseMode: 'hidden',
  sidebarWidth: 224,
  railWidth: 64,
  topbarHeight: 54,
  enableShortcut: true,
  mobileOpen: undefined,
})

const emit = defineEmits<{
  'update:collapsed': [value: boolean]
  'update:mobileOpen': [value: boolean]
}>()

function loadStoredCollapsed(): boolean {
  if (!props.storageKey || typeof window === 'undefined') return props.defaultCollapsed
  try {
    const stored = window.localStorage.getItem(props.storageKey)
    if (stored === '1') return true
    if (stored === '0') return false
    return props.defaultCollapsed
  } catch {
    return props.defaultCollapsed
  }
}

const internalCollapsed = ref(loadStoredCollapsed())
const internalMobileOpen = ref(false)

const isCollapsed = computed(() =>
  props.collapsed !== undefined ? props.collapsed : internalCollapsed.value,
)

const isMobileOpen = computed(() =>
  props.mobileOpen !== undefined ? props.mobileOpen : internalMobileOpen.value,
)

watch(
  () => props.collapsed,
  (val) => {
    if (val !== undefined) internalCollapsed.value = val
  },
)

function setCollapsed(next: boolean) {
  internalCollapsed.value = next
  emit('update:collapsed', next)
  if (props.storageKey && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(props.storageKey, next ? '1' : '0')
    } catch {
      // Ignore storage errors
    }
  }
}

function toggleCollapsed() {
  setCollapsed(!isCollapsed.value)
}

function setMobileOpen(next: boolean) {
  internalMobileOpen.value = next
  emit('update:mobileOpen', next)
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

function handleKeydown(event: KeyboardEvent) {
  if (!props.enableShortcut) return
  if (
    (event.key === 'b' || event.key === 'B') &&
    (event.metaKey || event.ctrlKey) &&
    !event.altKey &&
    !event.shiftKey &&
    !isEditableTarget(event.target)
  ) {
    event.preventDefault()
    toggleCollapsed()
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})

const currentSidebarWidth = computed(() => {
  if (!isCollapsed.value) return props.sidebarWidth
  return props.collapseMode === 'rail' ? props.railWidth : 0
})

const handleLeft = computed(() => {
  if (!isCollapsed.value) return props.sidebarWidth - 12
  return props.collapseMode === 'rail' ? props.railWidth - 12 : 10
})

const isHiddenCollapsed = computed(() => isCollapsed.value && props.collapseMode === 'hidden')

const shellStyle = computed(() => ({
  '--vk-topbar-height': `${props.topbarHeight}px`,
}))

defineExpose({
  isCollapsed,
  toggleCollapsed,
  setCollapsed,
  isMobileOpen,
  setMobileOpen,
})
</script>

<template>
  <div class="vk-shell" :style="shellStyle">
    <button
      type="button"
      class="vk-shell__crosshair"
      :style="{ top: `${topbarHeight}px`, left: `${handleLeft}px` }"
      :aria-label="isCollapsed ? '展开侧边栏' : '收起侧边栏'"
      :aria-expanded="!isCollapsed"
      @click="toggleCollapsed"
    >
      <v-icon
        name="chevron-left"
        :size="14"
        class="vk-shell__crosshair-icon"
        :class="{ 'vk-shell__crosshair-icon--rotated': isCollapsed }"
      />
    </button>

    <aside
      class="vk-shell__aside"
      :class="{ 'vk-shell__aside--hidden': isHiddenCollapsed }"
      :style="{ width: `${currentSidebarWidth}px` }"
      :aria-hidden="isHiddenCollapsed ? 'true' : undefined"
    >
      <slot name="sidebar" :collapsed="isCollapsed" :collapse-mode="collapseMode" />
    </aside>

    <div class="vk-shell__main">
      <header
        v-if="$slots.topbar"
        class="vk-shell__topbar"
        :class="{ 'vk-shell__topbar--reopen-offset': isHiddenCollapsed }"
      >
        <slot
          name="topbar"
          :collapsed="isCollapsed"
          :toggle-collapsed="toggleCollapsed"
          :open-mobile="() => setMobileOpen(true)"
        />
      </header>
      <main class="vk-shell__content">
        <slot :collapsed="isCollapsed" :toggle-collapsed="toggleCollapsed" />
      </main>
    </div>

    <div v-if="isMobileOpen" class="vk-shell__backdrop" @click="setMobileOpen(false)" />
    <aside v-if="isMobileOpen" class="vk-shell__mobile-drawer" aria-label="移动端导航">
      <slot
        name="sidebar"
        :collapsed="false"
        :collapse-mode="collapseMode"
        :close-mobile="() => setMobileOpen(false)"
      />
    </aside>
  </div>
</template>
