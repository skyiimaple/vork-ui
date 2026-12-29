<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, useSlots, watch } from 'vue'
import { useVirtualList } from '../composables/use-virtual-list'
import VIcon from '../icons/VIcon.vue'
import VCheckbox from './VCheckbox.vue'
import VEmptyState from './VEmptyState.vue'
import VSkeleton from './VSkeleton.vue'

export interface VTableColumn {
  key: string
  label: string
  sortable?: boolean
  width?: string
  minWidth?: string
  align?: 'left' | 'center' | 'right'
  wrap?: boolean
  ellipsis?: boolean
  fixed?: 'left' | 'right'
  hideable?: boolean
  defaultVisible?: boolean
}

export interface VTableColumnSetting {
  key: string
  visible: boolean
}

export type SortOrder = 'asc' | 'desc' | null
export type TableDensity = 'compact' | 'default' | 'comfortable'
export type RowRecord = Record<string, unknown>
export type RowKeyValue = string | number

export interface VDataTableProps {
  columns: readonly VTableColumn[]
  rows: readonly RowRecord[]
  rowKey?: string | ((row: RowRecord, index: number) => RowKeyValue)
  density?: TableDensity
  maxHeight?: string
  stickyHeader?: boolean
  scrollX?: string | number
  fixedSelection?: boolean
  fixedActions?: boolean
  actionsWidth?: string
  actionsAlign?: 'left' | 'center' | 'right'
  virtual?: boolean
  rowHeight?: number
  overscan?: number
  dynamicRowHeight?: boolean
  columnSettings?: boolean
  storageKey?: string
  columnSettingsLabel?: string
  loading?: boolean
  selectable?: boolean
  selectedKeys?: readonly RowKeyValue[]
  sortKey?: string
  sortOrder?: SortOrder
  emptyText?: string
}

const SETTINGS_VERSION = 1
const PANEL_WIDTH = 248
const VIEWPORT_GAP = 8

const props = withDefaults(defineProps<VDataTableProps>(), {
  rowKey: 'id',
  density: 'default',
  stickyHeader: false,
  fixedSelection: undefined,
  fixedActions: undefined,
  actionsWidth: '96px',
  actionsAlign: 'left',
  virtual: false,
  overscan: 6,
  dynamicRowHeight: false,
  columnSettings: false,
  columnSettingsLabel: '列设置',
  loading: false,
  selectable: false,
  selectedKeys: () => [],
  emptyText: '暂无数据',
})

const emit = defineEmits<{
  'update:selectedKeys': [keys: RowKeyValue[]]
  'update:sortKey': [key: string]
  'update:sortOrder': [order: SortOrder]
  'update:columnSettings': [settings: VTableColumnSetting[]]
  sort: [payload: { key: string; order: SortOrder }]
}>()

const slots = useSlots()
const headerWrapRef = ref<HTMLElement | null>(null)
const tableWrapRef = ref<HTMLElement | null>(null)
const scrollbarWidth = ref(0)
const settingsBtnRef = ref<HTMLButtonElement | null>(null)
const settingsPanelRef = ref<HTMLElement | null>(null)
const settingsOpen = ref(false)
const settingsPanelStyle = ref<Record<string, string>>({})
const settingsOpenAbove = ref(false)
const rafId = ref<number | null>(null)

function buildDefaultSettings(): VTableColumnSetting[] {
  return props.columns.map((col) => ({
    key: col.key,
    visible: col.hideable === false ? true : col.defaultVisible !== false,
  }))
}

function reconcileSettings(saved: readonly VTableColumnSetting[]): VTableColumnSetting[] {
  const columnMap = new Map(props.columns.map((col) => [col.key, col]))
  const seen = new Set<string>()
  const next: VTableColumnSetting[] = []

  for (const item of saved) {
    if (!item || typeof item.key !== 'string' || seen.has(item.key)) continue
    const col = columnMap.get(item.key)
    if (!col) continue
    seen.add(item.key)
    next.push({
      key: col.key,
      visible: col.hideable === false ? true : Boolean(item.visible),
    })
  }

  for (const col of props.columns) {
    if (seen.has(col.key)) continue
    next.push({
      key: col.key,
      visible: col.hideable === false ? true : col.defaultVisible !== false,
    })
  }

  if (next.length > 0 && next.every((item) => !item.visible)) {
    next[0]!.visible = true
  }
  return next
}

function loadSettings(): VTableColumnSetting[] {
  if (!props.storageKey || typeof window === 'undefined') {
    return reconcileSettings(buildDefaultSettings())
  }
  try {
    const raw = window.localStorage.getItem(props.storageKey)
    if (!raw) return reconcileSettings(buildDefaultSettings())
    const parsed = JSON.parse(raw) as unknown
    if (
      parsed &&
      typeof parsed === 'object' &&
      'columns' in parsed &&
      Array.isArray((parsed as { columns?: unknown }).columns)
    ) {
      return reconcileSettings((parsed as { columns: VTableColumnSetting[] }).columns)
    }
  } catch {
    // Ignore storage read / JSON parse errors and fall back to defaults.
  }
  return reconcileSettings(buildDefaultSettings())
}

function saveSettings(next: readonly VTableColumnSetting[]) {
  if (!props.storageKey || typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      props.storageKey,
      JSON.stringify({ version: SETTINGS_VERSION, columns: next }),
    )
  } catch {
    // Ignore quota or privacy mode errors.
  }
}

const columnSettingsState = ref<VTableColumnSetting[]>(loadSettings())

const columnKeySignature = computed(() => props.columns.map((col) => col.key).join('\0'))

watch(
  () => [props.storageKey, columnKeySignature.value] as const,
  ([nextKey], [prevKey]) => {
    if (nextKey !== prevKey) {
      columnSettingsState.value = loadSettings()
    } else {
      columnSettingsState.value = reconcileSettings(columnSettingsState.value)
    }
  },
)

const orderedColumns = computed(() => {
  const columnMap = new Map(props.columns.map((col) => [col.key, col]))
  const list: Array<{ column: VTableColumn; visible: boolean }> = []
  for (const item of columnSettingsState.value) {
    const col = columnMap.get(item.key)
    if (col) list.push({ column: col, visible: item.visible })
  }
  return list
})

const visibleColumns = computed(() =>
  orderedColumns.value.filter((entry) => entry.visible).map((entry) => entry.column),
)

const visibleColumnSignature = computed(() => visibleColumns.value.map((col) => col.key).join('\0'))
const visibleCount = computed(() => visibleColumns.value.length)
const hiddenCount = computed(() => Math.max(0, props.columns.length - visibleCount.value))
const allColumnsVisible = computed(
  () => orderedColumns.value.length > 0 && orderedColumns.value.every((entry) => entry.visible),
)
const someColumnsVisible = computed(
  () => !allColumnsVisible.value && orderedColumns.value.some((entry) => entry.visible),
)
const settingsTooltip = computed(() =>
  hiddenCount.value > 0
    ? `${props.columnSettingsLabel}（${visibleCount.value}/${props.columns.length}）`
    : props.columnSettingsLabel,
)

const effectiveColspan = computed(
  () => visibleColumns.value.length + (props.selectable ? 1 : 0) + (slots.actions ? 1 : 0),
)

const effectiveRowHeight = computed(() => {
  if (props.rowHeight && props.rowHeight > 0) return props.rowHeight
  if (props.density === 'compact') return 34
  if (props.density === 'comfortable') return 48
  return 40
})

const effectiveMaxHeight = computed(() => props.maxHeight ?? (props.virtual ? '420px' : undefined))
const isVirtualActive = computed(() =>
  Boolean(props.virtual && !props.loading && props.rows.length > 0),
)

function cloneSettings(next: readonly VTableColumnSetting[]): VTableColumnSetting[] {
  return next.map((item) => ({ key: item.key, visible: item.visible }))
}

function toggleColumnVisible(key: string, visible: boolean) {
  const col = props.columns.find((item) => item.key === key)
  if (!col) return
  if (col.hideable === false) return
  if (!visible && visibleCount.value <= 1) return
  const next = columnSettingsState.value.map((item) =>
    item.key === key ? { ...item, visible } : { ...item },
  )
  columnSettingsState.value = next
  saveSettings(next)
  emit('update:columnSettings', cloneSettings(next))
}

function toggleAllColumnsVisible(checked: boolean) {
  const columnMap = new Map(props.columns.map((col) => [col.key, col]))
  const next = columnSettingsState.value.map((item) => {
    const col = columnMap.get(item.key)
    if (col?.hideable === false) return { ...item, visible: true }
    return { ...item, visible: checked }
  })
  if (next.length > 0 && next.every((item) => !item.visible)) {
    next[0]!.visible = true
  }
  columnSettingsState.value = next
  saveSettings(next)
  emit('update:columnSettings', cloneSettings(next))
}

function moveColumn(index: number, direction: -1 | 1) {
  const target = index + direction
  if (target < 0 || target >= columnSettingsState.value.length) return
  const next = columnSettingsState.value.map((item) => ({ ...item }))
  const current = next[index]!
  next[index] = next[target]!
  next[target] = current
  columnSettingsState.value = next
  saveSettings(next)
  emit('update:columnSettings', cloneSettings(next))
}

function resetColumnSettings() {
  const next = reconcileSettings(buildDefaultSettings())
  columnSettingsState.value = next
  if (props.storageKey && typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(props.storageKey)
    } catch {
      // Ignore storage removal errors.
    }
  }
  emit('update:columnSettings', cloneSettings(next))
}

function updateSettingsPosition(measuredHeight?: number) {
  const trigger = settingsBtnRef.value
  if (!trigger || typeof window === 'undefined') return
  const rect = trigger.getBoundingClientRect()
  const estHeight = measuredHeight ?? Math.min(340, 64 + props.columns.length * 36)
  const spaceBelow = window.innerHeight - rect.bottom - VIEWPORT_GAP
  const spaceAbove = rect.top - VIEWPORT_GAP
  const shouldOpenAbove = spaceBelow < estHeight && spaceAbove > spaceBelow
  settingsOpenAbove.value = shouldOpenAbove

  const maxLeft = Math.max(VIEWPORT_GAP, window.innerWidth - PANEL_WIDTH - VIEWPORT_GAP)
  const idealLeft = rect.right - PANEL_WIDTH
  const left = Math.min(Math.max(VIEWPORT_GAP, idealLeft), maxLeft)

  settingsPanelStyle.value = {
    left: `${Math.round(left)}px`,
    top: shouldOpenAbove ? 'auto' : `${Math.round(rect.bottom + 6)}px`,
    bottom: shouldOpenAbove ? `${Math.round(window.innerHeight - rect.top + 6)}px` : 'auto',
    width: `${PANEL_WIDTH}px`,
  }
}

function scheduleSettingsPosition() {
  if (typeof window === 'undefined') return
  if (rafId.value !== null) return
  rafId.value = window.requestAnimationFrame(() => {
    rafId.value = null
    updateSettingsPosition(settingsPanelRef.value?.getBoundingClientRect().height)
  })
}

async function openSettings() {
  updateSettingsPosition()
  settingsOpen.value = true
  await nextTick()
  const actualHeight = settingsPanelRef.value?.getBoundingClientRect().height
  if (actualHeight) updateSettingsPosition(actualHeight)
}

function closeSettings() {
  settingsOpen.value = false
}

function toggleSettings() {
  if (settingsOpen.value) closeSettings()
  else void openSettings()
}

function handlePointerDown(event: PointerEvent) {
  if (!settingsOpen.value) return
  const target = event.target as Node | null
  if (!target) return
  if (settingsBtnRef.value?.contains(target) || settingsPanelRef.value?.contains(target)) return
  closeSettings()
}

function handleKeydown(event: KeyboardEvent) {
  if (settingsOpen.value && event.key === 'Escape') {
    event.preventDefault()
    closeSettings()
    settingsBtnRef.value?.focus()
  }
}

watch(settingsOpen, (isOpen) => {
  if (typeof window === 'undefined') return
  if (isOpen) {
    window.addEventListener('resize', scheduleSettingsPosition)
    window.addEventListener('scroll', scheduleSettingsPosition, true)
  } else {
    window.removeEventListener('resize', scheduleSettingsPosition)
    window.removeEventListener('scroll', scheduleSettingsPosition, true)
    if (rafId.value !== null) {
      window.cancelAnimationFrame(rafId.value)
      rafId.value = null
    }
  }
})

const measuredColWidths = ref<Record<string, number>>({})
const scrolledLeft = ref(false)
const scrolledRight = ref(false)
let tableResizeObserver: ResizeObserver | null = null
let scrollRafId: number | null = null

function parsePx(raw?: string): number {
  if (!raw) return 0
  const trimmed = raw.trim()
  const match = /^(\d+(?:\.\d+)?)px$/.exec(trimmed)
  if (!match) return 0
  const val = Number.parseFloat(match[1]!)
  return Number.isFinite(val) && val > 0 ? val : 0
}

const hasLeftFixedCol = computed(() => visibleColumns.value.some((col) => col.fixed === 'left'))
const hasRightFixedCol = computed(() => visibleColumns.value.some((col) => col.fixed === 'right'))

const isSelectionFixed = computed(
  () => props.selectable && (props.fixedSelection ?? hasLeftFixedCol.value),
)
const isActionsFixed = computed(
  () => Boolean(slots.actions) && (props.fixedActions ?? hasRightFixedCol.value),
)

const hasAnyFixed = computed(
  () =>
    isSelectionFixed.value ||
    isActionsFixed.value ||
    hasLeftFixedCol.value ||
    hasRightFixedCol.value,
)

const visibleTotalWidth = computed(() => {
  let total = props.selectable ? 40 : 0
  for (const col of visibleColumns.value) {
    total += parsePx(col.width) || parsePx(col.minWidth) || 140
  }
  if (slots.actions) {
    total += parsePx(props.actionsWidth) || 96
  }
  return total
})

const tableMinWidth = computed(() => {
  if (props.scrollX !== undefined && props.scrollX !== '') {
    const rawScrollX = typeof props.scrollX === 'number' ? `${props.scrollX}px` : props.scrollX
    if (hiddenCount.value > 0) {
      const scrollXPx = parsePx(rawScrollX)
      if (scrollXPx > 0) {
        return `${Math.min(scrollXPx, visibleTotalWidth.value)}px`
      }
    }
    return rawScrollX
  }
  if (!hasAnyFixed.value) return undefined
  return `${visibleTotalWidth.value}px`
})

const actionsColStyle = computed(() => ({ width: props.actionsWidth }))

function getColGroupStyle(col: VTableColumn): Record<string, string> | undefined {
  if (col.width) return { width: col.width }
  if (col.fixed && col.minWidth) return { width: col.minWidth }
  return undefined
}

function resolveColWidth(key: string, fallback: number): number {
  const measured = measuredColWidths.value[key]
  if (typeof measured === 'number' && measured > 0) return measured
  return fallback
}

const fixedMeta = computed(() => {
  const leftOffsets: Record<string, number> = {}
  const rightOffsets: Record<string, number> = {}
  let lastLeftKey: string | null = null
  let firstRightKey: string | null = null

  let leftCursor = 0
  let selectionIsLastLeft = false
  if (isSelectionFixed.value) {
    leftCursor += resolveColWidth('__check__', 40)
    if (!hasLeftFixedCol.value) selectionIsLastLeft = true
  }

  for (const col of visibleColumns.value) {
    if (col.fixed !== 'left') continue
    leftOffsets[col.key] = leftCursor
    lastLeftKey = col.key
    leftCursor += resolveColWidth(col.key, parsePx(col.width) || parsePx(col.minWidth) || 120)
  }

  let rightCursor = 0
  let actionsIsFirstRight = false
  if (isActionsFixed.value) {
    rightCursor += resolveColWidth('__actions__', parsePx(props.actionsWidth) || 96)
    if (!hasRightFixedCol.value) actionsIsFirstRight = true
  }

  for (let i = visibleColumns.value.length - 1; i >= 0; i--) {
    const col = visibleColumns.value[i]!
    if (col.fixed !== 'right') continue
    rightOffsets[col.key] = rightCursor
    firstRightKey = col.key
    rightCursor += resolveColWidth(col.key, parsePx(col.width) || parsePx(col.minWidth) || 120)
  }

  return {
    leftOffsets,
    rightOffsets,
    lastLeftKey,
    firstRightKey,
    selectionIsLastLeft,
    actionsIsFirstRight,
  }
})

function getSelectionFixedClasses() {
  if (!isSelectionFixed.value) return undefined
  return {
    'vk-table__cell--fixed': true,
    'vk-table__cell--fixed-left': true,
    'vk-table__cell--fixed-left-last': fixedMeta.value.selectionIsLastLeft,
  }
}

function getActionsFixedClasses() {
  if (!isActionsFixed.value) return undefined
  return {
    'vk-table__cell--fixed': true,
    'vk-table__cell--fixed-right': true,
    'vk-table__cell--fixed-right-first': fixedMeta.value.actionsIsFirstRight,
  }
}

function getCellFixedClasses(col: VTableColumn) {
  if (col.fixed === 'left') {
    return {
      'vk-table__cell--fixed': true,
      'vk-table__cell--fixed-left': true,
      'vk-table__cell--fixed-left-last': fixedMeta.value.lastLeftKey === col.key,
    }
  }
  if (col.fixed === 'right') {
    return {
      'vk-table__cell--fixed': true,
      'vk-table__cell--fixed-right': true,
      'vk-table__cell--fixed-right-first': fixedMeta.value.firstRightKey === col.key,
    }
  }
  return undefined
}

function getCellFixedStyle(col: VTableColumn): Record<string, string | undefined> {
  const base: Record<string, string | undefined> = {
    width: col.width,
    minWidth: col.minWidth,
    textAlign: col.align ?? 'left',
  }
  if (col.fixed === 'left') {
    base.left = `${fixedMeta.value.leftOffsets[col.key] ?? 0}px`
  } else if (col.fixed === 'right') {
    base.right = `${fixedMeta.value.rightOffsets[col.key] ?? 0}px`
  }
  return base
}

function updateScrollbarWidth() {
  const el = tableWrapRef.value
  if (!el) return
  const width = Math.max(0, el.offsetWidth - el.clientWidth)
  if (scrollbarWidth.value !== width) {
    scrollbarWidth.value = width
  }
}

function updateHorizontalScroll() {
  const el = tableWrapRef.value
  if (!el) return
  if (el.scrollWidth <= el.clientWidth + 1) {
    if (el.scrollLeft !== 0) el.scrollLeft = 0
    if (headerWrapRef.value && headerWrapRef.value.scrollLeft !== 0) {
      headerWrapRef.value.scrollLeft = 0
    }
    scrolledLeft.value = false
    scrolledRight.value = false
    return
  }
  scrolledLeft.value = el.scrollLeft > 1
  scrolledRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1
}

function measureFixedHeaders() {
  const el = headerWrapRef.value
  if (!el || !hasAnyFixed.value) return
  const headers = el.querySelectorAll('thead th[data-fixed-key]')
  const next: Record<string, number> = {}
  let changed = false
  for (const th of headers) {
    const key = th.getAttribute('data-fixed-key')
    if (!key) continue
    const width = Math.round(th.getBoundingClientRect().width)
    if (width > 0) {
      next[key] = width
      if (measuredColWidths.value[key] !== width) changed = true
    }
  }
  if (changed) {
    measuredColWidths.value = next
  }
}

function handleTableScroll() {
  if (headerWrapRef.value && tableWrapRef.value) {
    headerWrapRef.value.scrollLeft = tableWrapRef.value.scrollLeft
  }
  if (typeof window === 'undefined') {
    updateHorizontalScroll()
    return
  }
  if (scrollRafId !== null) return
  scrollRafId = window.requestAnimationFrame(() => {
    scrollRafId = null
    updateHorizontalScroll()
  })
}

watch(
  () => [
    columnKeySignature.value,
    visibleColumnSignature.value,
    props.selectable,
    props.density,
    props.scrollX,
    props.rows.length,
    effectiveMaxHeight.value,
    props.actionsWidth,
  ],
  () => {
    void nextTick(() => {
      updateScrollbarWidth()
      measureFixedHeaders()
      updateHorizontalScroll()
    })
  },
)

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeydown)
  }
  const el = tableWrapRef.value
  if (el) {
    el.addEventListener('scroll', handleTableScroll, { passive: true })
    if (typeof ResizeObserver !== 'undefined') {
      tableResizeObserver = new ResizeObserver(() => {
        updateScrollbarWidth()
        measureFixedHeaders()
        updateHorizontalScroll()
      })
      tableResizeObserver.observe(el)
    }
    void nextTick(() => {
      updateScrollbarWidth()
      measureFixedHeaders()
      updateHorizontalScroll()
    })
  }
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('pointerdown', handlePointerDown)
    document.removeEventListener('keydown', handleKeydown)
  }
  if (tableWrapRef.value) {
    tableWrapRef.value.removeEventListener('scroll', handleTableScroll)
  }
  if (tableResizeObserver) {
    tableResizeObserver.disconnect()
    tableResizeObserver = null
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', scheduleSettingsPosition)
    window.removeEventListener('scroll', scheduleSettingsPosition, true)
    if (rafId.value !== null) {
      window.cancelAnimationFrame(rafId.value)
      rafId.value = null
    }
    if (scrollRafId !== null) {
      window.cancelAnimationFrame(scrollRafId)
      scrollRafId = null
    }
  }
})

function resolveRowKey(row: RowRecord, index: number): RowKeyValue {
  if (typeof props.rowKey === 'function') return props.rowKey(row, index)
  const val = row[props.rowKey]
  if (typeof val === 'string' || typeof val === 'number') return val
  return index
}

const rowKeys = computed(() => props.rows.map((row, idx) => resolveRowKey(row, idx)))

const allSelected = computed(
  () => rowKeys.value.length > 0 && rowKeys.value.every((key) => props.selectedKeys.includes(key)),
)

const someSelected = computed(
  () => !allSelected.value && rowKeys.value.some((key) => props.selectedKeys.includes(key)),
)

function toggleAll(checked: boolean) {
  emit('update:selectedKeys', checked ? [...rowKeys.value] : [])
}

function toggleRow(key: RowKeyValue, checked: boolean) {
  const next = new Set(props.selectedKeys)
  if (checked) next.add(key)
  else next.delete(key)
  emit('update:selectedKeys', Array.from(next))
}

function handleSort(column: VTableColumn) {
  if (!column.sortable) return
  if (props.sortKey !== column.key || !props.sortOrder) {
    emit('update:sortKey', column.key)
    emit('update:sortOrder', 'asc')
    emit('sort', { key: column.key, order: 'asc' })
  } else if (props.sortOrder === 'asc') {
    emit('update:sortKey', column.key)
    emit('update:sortOrder', 'desc')
    emit('sort', { key: column.key, order: 'desc' })
  } else {
    emit('update:sortKey', '')
    emit('update:sortOrder', null)
    emit('sort', { key: '', order: null })
  }
}

const {
  visibleItems: virtualRows,
  topPadding,
  bottomPadding,
  measureItem,
  invalidateHeights,
  scrollToIndex,
  scrollToOffset,
} = useVirtualList({
  items: () => props.rows,
  containerRef: tableWrapRef,
  itemHeight: effectiveRowHeight,
  overscan: () => props.overscan,
  enabled: isVirtualActive,
  dynamic: () => props.dynamicRowHeight,
  getItemKey: (row, idx) => resolveRowKey(row, idx),
})

const renderedRows = computed(() => {
  if (isVirtualActive.value) return virtualRows.value
  return props.rows.map((row, index) => ({
    item: row,
    index,
    key: resolveRowKey(row, index),
  }))
})

defineExpose({
  resetColumnSettings,
  scrollToIndex,
  scrollToOffset,
  invalidateHeights,
})
</script>

<template>
  <div class="vk-table-container">
    <div v-if="$slots.toolbar" class="vk-table__toolbar">
      <div class="vk-table__toolbar-left">
        <slot name="toolbar" />
      </div>
    </div>

    <div
      class="vk-table-stage"
      :class="[
        `vk-table-stage--${density}`,
        {
          'vk-table-stage--with-settings': columnSettings,
          'vk-table-stage--scrolled-left': scrolledLeft,
          'vk-table-stage--scrolled-right': scrolledRight,
        },
      ]"
    >
      <button
        v-if="columnSettings"
        ref="settingsBtnRef"
        type="button"
        class="vk-table__settings-btn"
        :class="{
          'vk-table__settings-btn--open': settingsOpen,
          'vk-table__settings-btn--filtered': hiddenCount > 0,
        }"
        :aria-label="settingsTooltip"
        :title="settingsTooltip"
        :aria-expanded="settingsOpen"
        aria-haspopup="dialog"
        @click="toggleSettings"
      >
        <v-icon name="settings" :size="12" />
        <span v-if="hiddenCount > 0" class="vk-table__settings-dot" aria-hidden="true" />
      </button>

      <div class="vk-table-header-bar">
        <div
          ref="headerWrapRef"
          class="vk-table-header-wrap"
          :style="scrollbarWidth > 0 ? { marginRight: `${scrollbarWidth}px` } : undefined"
        >
          <table
            class="vk-table vk-table--header"
            :class="`vk-table--${density}`"
            :style="tableMinWidth ? { minWidth: tableMinWidth } : undefined"
          >
            <colgroup>
              <col v-if="selectable" style="width: 40px" />
              <col v-for="col in visibleColumns" :key="col.key" :style="getColGroupStyle(col)" />
              <col v-if="$slots.actions" :style="actionsColStyle" />
            </colgroup>
            <thead>
              <tr>
                <th
                  v-if="selectable"
                  data-fixed-key="__check__"
                  class="vk-table__cell--check"
                  :class="getSelectionFixedClasses()"
                  :style="isSelectionFixed ? { left: '0px' } : undefined"
                >
                  <v-checkbox
                    :model-value="allSelected"
                    :indeterminate="someSelected"
                    @update:model-value="toggleAll"
                  />
                </th>
                <th
                  v-for="col in visibleColumns"
                  :key="col.key"
                  :data-fixed-key="col.key"
                  :class="getCellFixedClasses(col)"
                  :style="getCellFixedStyle(col)"
                >
                  <button
                    v-if="col.sortable"
                    type="button"
                    class="vk-table__sort"
                    :class="{ 'vk-table__sort--active': sortKey === col.key && Boolean(sortOrder) }"
                    @click="handleSort(col)"
                  >
                    <span>{{ col.label }}</span>
                    <v-icon
                      :name="
                        sortKey === col.key && sortOrder
                          ? sortOrder === 'asc'
                            ? 'arrow-up'
                            : 'arrow-down'
                          : 'arrow-up-down'
                      "
                      :size="13"
                    />
                  </button>
                  <span v-else>{{ col.label }}</span>
                </th>
                <th
                  v-if="$slots.actions"
                  data-fixed-key="__actions__"
                  class="vk-table__cell--actions"
                  :class="getActionsFixedClasses()"
                  :style="{
                    right: isActionsFixed ? '0px' : undefined,
                    textAlign: actionsAlign,
                  }"
                >
                  操作
                </th>
              </tr>
            </thead>
          </table>
        </div>
      </div>

      <div
        ref="tableWrapRef"
        class="vk-table-wrap vk-table-body-wrap"
        :class="{
          'vk-table-wrap--scrollable': Boolean(effectiveMaxHeight),
          'vk-table-wrap--sticky': stickyHeader || Boolean(effectiveMaxHeight),
          'vk-table-wrap--scrolled-left': scrolledLeft,
          'vk-table-wrap--scrolled-right': scrolledRight,
        }"
        :style="effectiveMaxHeight ? { maxHeight: effectiveMaxHeight } : undefined"
      >
        <table
          class="vk-table vk-table--body"
          :class="`vk-table--${density}`"
          :style="tableMinWidth ? { minWidth: tableMinWidth } : undefined"
        >
          <colgroup>
            <col v-if="selectable" style="width: 40px" />
            <col v-for="col in visibleColumns" :key="col.key" :style="getColGroupStyle(col)" />
            <col v-if="$slots.actions" :style="actionsColStyle" />
          </colgroup>
          <tbody v-if="loading">
            <tr v-for="n in 4" :key="n" class="vk-table__row--state">
              <td class="vk-table__cell--loading" :colspan="effectiveColspan">
                <v-skeleton variant="text" :lines="1" />
              </td>
            </tr>
          </tbody>
          <tbody v-else-if="rows.length">
            <tr
              v-if="isVirtualActive && topPadding > 0"
              class="vk-table__row--spacer"
              aria-hidden="true"
            >
              <td :colspan="effectiveColspan" :style="{ height: `${topPadding}px` }" />
            </tr>
            <tr
              v-for="entry in renderedRows"
              :key="String(entry.key)"
              :ref="
                isVirtualActive && dynamicRowHeight
                  ? (el) => measureItem(entry.index, el as Element | null)
                  : undefined
              "
              :style="
                isVirtualActive && !dynamicRowHeight
                  ? { height: `${effectiveRowHeight}px` }
                  : undefined
              "
            >
              <td
                v-if="selectable"
                class="vk-table__cell--check"
                :class="getSelectionFixedClasses()"
                :style="isSelectionFixed ? { left: '0px' } : undefined"
              >
                <v-checkbox
                  :model-value="selectedKeys.includes(entry.key)"
                  @update:model-value="(val) => toggleRow(entry.key, val)"
                />
              </td>
              <td
                v-for="col in visibleColumns"
                :key="col.key"
                :class="[
                  getCellFixedClasses(col),
                  {
                    'vk-table__cell--wrap': col.wrap,
                    'vk-table__cell--ellipsis': col.ellipsis,
                  },
                ]"
                :style="getCellFixedStyle(col)"
              >
                <slot
                  :name="`cell-${col.key}`"
                  :row="entry.item"
                  :value="entry.item[col.key]"
                  :index="entry.index"
                >
                  {{ entry.item[col.key] ?? '' }}
                </slot>
              </td>
              <td
                v-if="$slots.actions"
                class="vk-table__cell--actions"
                :class="getActionsFixedClasses()"
                :style="{
                  right: isActionsFixed ? '0px' : undefined,
                  textAlign: actionsAlign,
                }"
              >
                <slot name="actions" :row="entry.item" :index="entry.index" />
              </td>
            </tr>
            <tr
              v-if="isVirtualActive && bottomPadding > 0"
              class="vk-table__row--spacer"
              aria-hidden="true"
            >
              <td :colspan="effectiveColspan" :style="{ height: `${bottomPadding}px` }" />
            </tr>
          </tbody>
          <tbody v-else>
            <tr class="vk-table__row--state">
              <td class="vk-table__cell--empty" :colspan="effectiveColspan">
                <slot name="empty">
                  <v-empty-state :title="emptyText" />
                </slot>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="$slots.footer" class="vk-table__footer">
      <slot name="footer" />
    </div>

    <teleport to="body">
      <transition name="vk-table-pop">
        <div
          v-if="settingsOpen"
          ref="settingsPanelRef"
          role="dialog"
          :aria-label="columnSettingsLabel"
          class="vk-table__settings-panel"
          :class="{ 'vk-table__settings-panel--above': settingsOpenAbove }"
          :style="settingsPanelStyle"
        >
          <div class="vk-table__settings-header">
            <span class="vk-table__settings-title">
              <v-checkbox
                :model-value="allColumnsVisible"
                :indeterminate="someColumnsVisible"
                label="全选"
                @update:model-value="toggleAllColumnsVisible"
              />
              <span class="vk-table__settings-count">{{ visibleCount }}/{{ columns.length }}</span>
            </span>
            <button type="button" class="vk-table__settings-reset" @click="resetColumnSettings">
              <v-icon name="rotate-ccw" :size="12" />
              <span>重置</span>
            </button>
          </div>
          <div class="vk-table__settings-list">
            <div
              v-for="(entry, index) in orderedColumns"
              :key="entry.column.key"
              class="vk-table__settings-item"
            >
              <v-checkbox
                :model-value="entry.visible"
                :label="entry.column.label"
                :disabled="entry.column.hideable === false || (entry.visible && visibleCount <= 1)"
                @update:model-value="(val) => toggleColumnVisible(entry.column.key, val)"
              />
              <div class="vk-table__settings-moves">
                <button
                  type="button"
                  class="vk-table__settings-move"
                  :aria-label="`上移 ${entry.column.label}`"
                  :disabled="index === 0"
                  @click="moveColumn(index, -1)"
                >
                  <v-icon name="arrow-up" :size="12" />
                </button>
                <button
                  type="button"
                  class="vk-table__settings-move"
                  :aria-label="`下移 ${entry.column.label}`"
                  :disabled="index === orderedColumns.length - 1"
                  @click="moveColumn(index, 1)"
                >
                  <v-icon name="arrow-down" :size="12" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </teleport>
  </div>
</template>
