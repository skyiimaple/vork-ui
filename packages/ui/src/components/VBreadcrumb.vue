<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import VIcon from '../icons/VIcon.vue'

export interface VBreadcrumbItem {
  key: string
  label: string
  icon?: string
  href?: string
  disabled?: boolean
}

export interface VBreadcrumbProps {
  items: readonly VBreadcrumbItem[]
  separatorIcon?: string
  maxItems?: number
  collapsible?: boolean
  collapseIcon?: string
}

const props = withDefaults(defineProps<VBreadcrumbProps>(), {
  separatorIcon: 'chevron-right',
  maxItems: 0,
  collapsible: true,
  collapseIcon: 'ellipsis',
})

const emit = defineEmits<{
  select: [item: VBreadcrumbItem, index: number]
}>()

interface RenderedBreadcrumbEntry {
  kind: 'item' | 'ellipsis'
  item?: VBreadcrumbItem
  originalIndex: number
}

const navRef = ref<HTMLElement | null>(null)
const listRef = ref<HTMLElement | null>(null)
const collapseBtnRef = ref<HTMLElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)

const isCollapsed = ref(false)
const requiredWidth = ref(0)
const menuOpen = ref(false)
const menuStyle = ref<Record<string, string>>({})

let resizeObserver: ResizeObserver | null = null

const entries = computed<RenderedBreadcrumbEntry[]>(() => {
  const list = props.items
  if (!props.maxItems || props.maxItems < 3 || list.length <= props.maxItems) {
    return list.map((item, idx) => ({ kind: 'item', item, originalIndex: idx }))
  }
  const tailCount = props.maxItems - 2
  const head = list[0]!
  const tail = list.slice(list.length - tailCount)
  return [
    { kind: 'item', item: head, originalIndex: 0 },
    { kind: 'ellipsis', originalIndex: -1 },
    ...tail.map((item, idx) => ({
      kind: 'item' as const,
      item,
      originalIndex: list.length - tailCount + idx,
    })),
  ]
})

const fullPathLabel = computed(() => props.items.map((item) => item.label).join(' / '))

function checkOverflow() {
  if (!props.collapsible || props.items.length === 0) {
    if (isCollapsed.value) {
      isCollapsed.value = false
      menuOpen.value = false
    }
    return
  }

  const nav = navRef.value
  if (!nav) return
  const available = nav.clientWidth
  if (available <= 0) return

  if (!isCollapsed.value) {
    const list = listRef.value
    if (!list) return
    const needed = list.scrollWidth
    if (needed > available + 1) {
      requiredWidth.value = needed
      isCollapsed.value = true
    }
  } else if (requiredWidth.value > 0 && available >= requiredWidth.value + 8) {
    isCollapsed.value = false
    menuOpen.value = false
  }
}

async function remeasure() {
  if (!props.collapsible) {
    isCollapsed.value = false
    menuOpen.value = false
    return
  }
  isCollapsed.value = false
  menuOpen.value = false
  requiredWidth.value = 0
  await nextTick()
  checkOverflow()
}

function updateMenuPosition() {
  const btn = collapseBtnRef.value
  if (!btn || typeof window === 'undefined') return
  const rect = btn.getBoundingClientRect()
  const menuWidth = menuRef.value?.offsetWidth ?? 220
  const left = Math.min(Math.max(8, rect.left), Math.max(8, window.innerWidth - menuWidth - 8))
  menuStyle.value = {
    top: `${rect.bottom + 4}px`,
    left: `${left}px`,
  }
}

async function toggleMenu() {
  if (!menuOpen.value) {
    updateMenuPosition()
    menuOpen.value = true
    await nextTick()
    updateMenuPosition()
  } else {
    menuOpen.value = false
  }
}

function handleSelect(item: VBreadcrumbItem, index: number, event: MouseEvent) {
  if (item.disabled || index === props.items.length - 1) return
  if (!item.href) {
    event.preventDefault()
  }
  menuOpen.value = false
  emit('select', item, index)
}

function handlePointerDown(event: PointerEvent) {
  if (!menuOpen.value) return
  const target = event.target as Node | null
  if (!target) return
  if (collapseBtnRef.value?.contains(target) || menuRef.value?.contains(target)) return
  menuOpen.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (menuOpen.value && event.key === 'Escape') {
    menuOpen.value = false
  }
}

watch(
  () => [props.items, props.maxItems, props.collapsible] as const,
  () => {
    void remeasure()
  },
  { deep: true },
)

onMounted(() => {
  void nextTick().then(checkOverflow)
  if (typeof ResizeObserver !== 'undefined' && navRef.value) {
    resizeObserver = new ResizeObserver(() => {
      checkOverflow()
    })
    resizeObserver.observe(navRef.value)
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
  if (typeof document !== 'undefined') {
    document.removeEventListener('pointerdown', handlePointerDown)
    document.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <nav
    ref="navRef"
    class="vk-breadcrumb"
    :class="{ 'vk-breadcrumb--collapsed': isCollapsed }"
    aria-label="面包屑导航"
  >
    <template v-if="isCollapsed">
      <button
        ref="collapseBtnRef"
        type="button"
        class="vk-breadcrumb__collapse-btn"
        :class="{ 'vk-breadcrumb__collapse-btn--open': menuOpen }"
        :title="fullPathLabel"
        aria-label="展开面包屑路径"
        aria-haspopup="menu"
        :aria-expanded="menuOpen"
        @click="toggleMenu"
      >
        <v-icon :name="collapseIcon" :size="16" />
      </button>

      <teleport to="body">
        <transition name="vk-popover-pop">
          <div
            v-if="menuOpen"
            ref="menuRef"
            class="vk-menu vk-breadcrumb__menu"
            role="menu"
            :style="menuStyle"
          >
            <template v-for="(item, idx) in items" :key="item.key">
              <a
                v-if="item.href && !item.disabled && idx !== items.length - 1"
                :href="item.href"
                role="menuitem"
                class="vk-menu__item vk-breadcrumb__menu-item"
                @click="handleSelect(item, idx, $event)"
              >
                <v-icon v-if="item.icon" :name="item.icon" :size="14" />
                <span class="vk-breadcrumb__menu-label">{{ item.label }}</span>
              </a>
              <button
                v-else
                type="button"
                role="menuitem"
                class="vk-menu__item vk-breadcrumb__menu-item"
                :class="{ 'vk-breadcrumb__menu-item--current': idx === items.length - 1 }"
                :disabled="item.disabled"
                :aria-current="idx === items.length - 1 ? 'page' : undefined"
                @click="handleSelect(item, idx, $event)"
              >
                <v-icon v-if="item.icon" :name="item.icon" :size="14" />
                <span class="vk-breadcrumb__menu-label">{{ item.label }}</span>
              </button>
            </template>
          </div>
        </transition>
      </teleport>
    </template>

    <ol v-else ref="listRef" class="vk-breadcrumb__list">
      <li
        v-for="(entry, pos) in entries"
        :key="entry.kind === 'ellipsis' ? 'ellipsis' : entry.item!.key"
        class="vk-breadcrumb__item"
      >
        <span v-if="pos > 0" class="vk-breadcrumb__sep" aria-hidden="true">
          <v-icon :name="separatorIcon" :size="13" />
        </span>

        <span v-if="entry.kind === 'ellipsis'" class="vk-breadcrumb__ellipsis" aria-hidden="true">
          …
        </span>

        <span
          v-else-if="entry.originalIndex === items.length - 1"
          class="vk-breadcrumb__current"
          aria-current="page"
        >
          <v-icon v-if="entry.item!.icon" :name="entry.item!.icon" :size="14" />
          <span class="vk-breadcrumb__label">{{ entry.item!.label }}</span>
        </span>

        <a
          v-else-if="entry.item!.href && !entry.item!.disabled"
          :href="entry.item!.href"
          class="vk-breadcrumb__link"
          @click="handleSelect(entry.item!, entry.originalIndex, $event)"
        >
          <v-icon v-if="entry.item!.icon" :name="entry.item!.icon" :size="14" />
          <span class="vk-breadcrumb__label">{{ entry.item!.label }}</span>
        </a>

        <button
          v-else
          type="button"
          class="vk-breadcrumb__link"
          :disabled="entry.item!.disabled"
          @click="handleSelect(entry.item!, entry.originalIndex, $event)"
        >
          <v-icon v-if="entry.item!.icon" :name="entry.item!.icon" :size="14" />
          <span class="vk-breadcrumb__label">{{ entry.item!.label }}</span>
        </button>
      </li>
    </ol>
  </nav>
</template>
